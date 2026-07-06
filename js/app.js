function cambiarTexto(){
 console.log('holis')
 //const parrafo = document.getElementById('parrafo')
 //const parrafo = document.getElementsByClassName('lead')
 //const parrafo = document.getElementsByTagName('p')
 const parrafo = document.querySelector('#parrafo')
 //const parrafo = document.querySelectorAll('p')
 console.log(parrafo)
 //parrafo.textContent = 'Mundial 2026 ⚽'
 //parrafo[1].innerHTML = '<strong class="color-parrafo">Mundial</strong> 2026 ⚽'
 parrafo.innerHTML = '<strong class="color-parrafo">Mundial 2026 ⚽</strong>'
}

const ocultarParrafo = ()=>{
    const parrafoOculto = document.getElementById('parrafo-oculto')
    parrafoOculto.classList.add('d-none')
}