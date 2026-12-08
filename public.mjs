import {mountDisclosures} from './disclosures.mjs';

const workspace=document.querySelector('#workspace');
mountDisclosures(workspace);

const level=document.querySelector('#level-choice');
if(level)level.addEventListener('change',()=>{
  const template=document.getElementById('bracket-level-'+level.value);
  if(template)document.querySelector('#bracket-content').replaceChildren(template.content.cloneNode(true));
});
