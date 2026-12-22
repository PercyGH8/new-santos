document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();
f.querySelector('output').textContent='Formulario válido. Demostración: no se ha enviado ningún dato.';f.reset()});
