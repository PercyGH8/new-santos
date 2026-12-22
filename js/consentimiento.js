const get=()=>document.cookie.match(/(?:^|; )cookie_consent=(\w+)/)?.[1];
const set=(n,v,s)=>document.cookie=`${n}=${v}; max-age=${s}; path=/; SameSite=Lax`;
function analitica(){if(!document.cookie.includes('_ga='))set('_ga','SIMULADO.'+Date.now(),63072000)}
function guardar(v){set('cookie_consent',v,31536000);v==='si'?analitica():set('_ga','',0);document.querySelector('.ban')?.remove()}
function banner(){document.querySelector('.ban')?.remove();
const d=document.createElement('div');d.className='ban';
d.innerHTML=`<p>Usamos una cookie propia necesaria y, si aceptas, analítica (simulada). <a href="cookies.html">Política de cookies</a></p><button data-v="si">Aceptar</button><button data-v="no">Rechazar</button><button id="conf">Configurar</button><div hidden><label><input type="checkbox" checked disabled> Técnicas</label> <label><input type="checkbox" id="an"> Analíticas</label> <button id="save">Guardar elección</button></div>`;
document.body.append(d);
d.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>guardar(b.dataset.v));
d.querySelector('#conf').onclick=()=>d.querySelector('div').hidden=false;
d.querySelector('#an').checked=get()==='si';
d.querySelector('#save').onclick=()=>guardar(d.querySelector('#an').checked?'si':'no')}
document.querySelector('#cfg').onclick=banner;
get()?get()==='si'&&analitica():banner();
