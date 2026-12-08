export function syncSectionButton(root) {
  const button=root.querySelector('#toggle-sections');
  if(!button)return;
  const sections=[...root.querySelectorAll('.section-fold')];
  button.textContent=sections.every(detail=>detail.open)?'Recolher todas as seções':'Expandir todas as seções';
}

export function mountDisclosures(root) {
  root.addEventListener('toggle',event=>{
    if(event.target.matches('.section-fold'))syncSectionButton(root);
  },true);
  root.addEventListener('click',event=>{
    if(!event.target.closest('#toggle-sections'))return;
    const sections=[...root.querySelectorAll('.section-fold')];
    const open=sections.some(detail=>!detail.open);
    for(const detail of sections)detail.open=open;
    syncSectionButton(root);
  });
  syncSectionButton(root);
}
