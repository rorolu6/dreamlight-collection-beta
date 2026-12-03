import json, urllib.request, urllib.parse, re, sys
from html.parser import HTMLParser
from pathlib import Path
BASE='https://dreamlightvalleywiki.com'
UA='DreamlightCollectionBeta/0.1 (diagnostic; https://github.com/rorolu6/dreamlight-collection-beta)'
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA}),timeout=25) as r:
        return r.read(8_000_001).decode('utf-8'),r.status
class Inspect(HTMLParser):
    def __init__(self):
        super().__init__(); self.headings=[]; self.links=[]; self.heading=None; self.tables=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ('h2','h3','h4'): self.heading=[]
        if tag=='a' and 'href' in a: self.links.append(a['href'])
        if tag=='table': self.tables+=1
    def handle_data(self,data):
        if self.heading is not None: self.heading.append(data)
    def handle_endtag(self,tag):
        if tag in ('h2','h3','h4') and self.heading is not None:
            self.headings.append(' '.join(''.join(self.heading).split())); self.heading=None

def inspect(title):
    url=BASE+'/'+urllib.parse.quote(title.replace(' ','_'))
    html,status=get(url); p=Inspect(); p.feed(html)
    if not p.headings or not p.tables: raise ValueError('Page sans structure attendue (blocage possible)')
    links=sorted(set(urllib.parse.unquote(urllib.parse.urlparse(x).path).lstrip('/') for x in p.links if urllib.parse.urlparse(x).netloc in ('','dreamlightvalleywiki.com','www.dreamlightvalleywiki.com') and re.search(r'Star_Path$',urllib.parse.unquote(urllib.parse.urlparse(x).path))))
    return {'status':status,'headings':p.headings,'tables':p.tables,'candidate_links':links}
def main():
    report={}; errors=0
    try:
        q=urllib.parse.urlencode({'action':'query','titles':'Star Path','prop':'revisions','rvprop':'ids|timestamp','format':'json','formatversion':2})
        raw,status=get(BASE+'/api.php?'+q); data=json.loads(raw); pages=data['query']['pages']; assert pages[0].get('revisions')
        report['api']={'status':status,'pages':pages}
    except Exception as e: report['api']={'error':str(e)}
    for title in ['Star_Path','Events','Pop_City_Star_Path','Seafaring_Star_Path','Holiday_Vacay_Star_Path']:
        try: report[title]=inspect(title)
        except Exception as e: report[title]={'error':str(e)}; errors+=1
    Path('starpath-probe-report.json').write_text(json.dumps(report,indent=2,ensure_ascii=False),encoding='utf-8')
    print(json.dumps(report,indent=2,ensure_ascii=False)); return int(errors>0)
if __name__=='__main__': sys.exit(main())
