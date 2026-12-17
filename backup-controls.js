/* Portfolio preview only; do not call store, order, account or checkout APIs. */
(() => {
const formats={1:['Rs. 599.00','Rs. 1,199.00','Rs. 600.00'],2:['Rs. 835.01','Rs. 2,399.00','Rs. 1,563.99']};
const displayPack=n=>{
 const values=formats[n];
 document.querySelectorAll('[data-pack]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.pack===String(n))));
 const sale=document.querySelector('.m-price-item--sale');
 const old=document.querySelector('.m-price__sale .m-price-item--regular,.m-price--on-sale s.m-price-item--regular');
 const saving=document.querySelector('[data-pack-saved]');
 if(sale)sale.textContent=values[0];if(old)old.textContent=values[1];if(saving)saving.textContent=values[2];
};
const stop=e=>{e.preventDefault();e.stopImmediatePropagation();};
const note=()=>{document.querySelector('.flow-demo-message')?.remove();const el=document.createElement('div');el.className='flow-demo-message';el.setAttribute('role','status');el.textContent='Portfolio demo only. Nothing was submitted.';document.body.append(el);setTimeout(()=>el.remove(),3000);};
document.addEventListener('submit',e=>{stop(e);note();},true);
document.addEventListener('click', e=>{
 const pack=e.target.closest('[data-pack]');if(pack){stop(e);displayPack(pack.dataset.pack);return;}
 const a=e.target.closest('a,button');if(!a)return;
 const href=a.getAttribute('href')||'';
 if(a.matches('[data-backup-only],[name=add],[name=checkout],[name=sr-headless-button]')||/\/((cart|checkout|account|buy)(\/|[?#]|$))/i.test(href)){stop(e);note();}
},true);
displayPack(2);
})();
