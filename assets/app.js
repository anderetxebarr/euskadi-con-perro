function filterTable(i,t){const q=document.getElementById(i).value.toLowerCase();document.querySelectorAll(`#${t} tbody tr`).forEach(tr=>{tr.style.display=tr.innerText.toLowerCase().includes(q)?'':'none'})}
function goLang(sel){if(sel.value) location.href=sel.value}

function enhanceResponsiveTables(){
  document.querySelectorAll('table').forEach(table=>{
    const headers=[...table.querySelectorAll('thead th')].map(th=>th.textContent.trim());
    table.querySelectorAll('tbody tr').forEach(row=>{
      [...row.children].forEach((cell,index)=>{
        if(!cell.dataset.label && headers[index]) cell.dataset.label=headers[index];
      });
    });
  });
}

document.addEventListener('DOMContentLoaded',enhanceResponsiveTables);
