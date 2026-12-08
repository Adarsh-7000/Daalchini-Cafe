const menuItems=cafe.menu.map((name,i)=>({name,src:`assets/menu/menu-${i+1}.webp`}));
const photos=cafe.photos.map((name,i)=>({name,src:`assets/images/photo-${String(i+1).padStart(2,'0')}.webp`}));
const dialog=document.querySelector('#lightbox');let active=[],index=0;
function show(){dialog.querySelector('img').src=active[index].src;dialog.querySelector('img').alt=active[index].name;dialog.querySelector('p').textContent=`${active[index].name} · ${index+1}/${active.length}`;}
function openImage(items,i){active=items;index=i;show();dialog.showModal();}
function move(n){index=(index+n+active.length)%active.length;show();}
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.querySelector('.prev').onclick=()=>move(-1);dialog.querySelector('.next').onclick=()=>move(1);dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
function render(container,items,caption){container.replaceChildren();items.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.className=caption?'tile':'';b.setAttribute('aria-label',`Enlarge ${item.name}`);const img=document.createElement('img');img.src=item.src;img.alt=item.name;img.loading='lazy';b.append(img);if(caption){const s=document.createElement('span');s.textContent=item.name;b.append(s);}b.onclick=()=>{openImage(items,i);window.cafeTrack?.(caption?"menu_view":"gallery_view");};container.append(b);});}
render(document.querySelector('#menu-grid'),menuItems,true);render(document.querySelector('#gallery-grid'),photos,false);
