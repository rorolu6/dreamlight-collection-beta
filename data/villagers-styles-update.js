// Appellations communiquées par la joueuse, 2 décembre 2026.
for(const v of window.VILLAGERS||[]){const names={Olaf:"Olaf Joies de l'hiver",Kristoff:"Kristoff célébration"};if(!Object.hasOwn(names,v.id))continue;const style=v.styles?.find(s=>s.id==='upcoming-dec2026');if(style){style.name_fr=names[v.id];style.status='available';style.name_status='source';}}
