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
    const botonOcultar = document.querySelectorAll('button')
    console.log(botonOcultar)

    if(botonOcultar[3].textContent === 'Ocultar'){
        parrafoOculto.classList.add('d-none')
        //parrafoOculto.className = 'd-none'
        botonOcultar[3].textContent = 'Mostrar'
        botonOcultar[3].classList.replace('btn-danger', 'btn-success')
    }
    else{
        parrafoOculto.classList.remove('d-none')
        botonOcultar[3].textContent = 'Ocultar'
        botonOcultar[3].classList.replace('btn-success', 'btn-danger')
    }
}

const eliminarParrafo = ()=>{
    const parrafo = document.getElementById('parrafo-eliminar')
    //eliminar un elemento del html
    parrafo.remove()
    botonEliminar.classList.add('disabled')
}

const crearTarea = (e)=>{
    e.preventDefault()
    //tomar el texto del input
    const inputTarea = document.querySelector('#tarea').value
    const ul = document.querySelector('#listaTareas');
    const regExp = /[a-zA-Z0-g ]+$/
    console.log(regExp.test(inputTarea))
    if(!regExp.test(inputTarea)){
        return alert('valor invalido')
    }
    //crear el li
    const li = document.createElement('li'); //<li></li>
    //estilizar el li
    li.textContent = inputTarea;//<li>Hola</li>
    li.classList.add('list-group-item') //agregarle estilos y clases al li
    ul.appendChild(li) //adicionar un elemento al final
    formularioTarea.reset()

    /*opcion 2
    ul.innertHTML += `<li class='list-group-item>${inputTarea}</li>'`*/
}

const mostrarAlert = ()=>{
    const alert = document.querySelector('.alert')
    window.setTimeout(()=>{
        alert.classList.remove('d-none')
    }, 3000)
}

const botonEliminar = document.querySelector('#btnEliminar')
const formularioTarea = document.querySelector('#formTarea')
const btnMostarAlert = document.querySelector('#btnMostrarAlert')
const reloj = document.querySelector('#reloj')
const btnDetenerReloj = document.querySelector('#btnDetenerReloj')

botonEliminar.addEventListener('click', eliminarParrafo)
formularioTarea.addEventListener('submit', crearTarea)
btnMostarAlert.addEventListener('click', mostrarAlert)
btnDetenerReloj.addEventListener('click', ()=>{
    clearInterval(idInterval)
})
//como llamar a una funcion si tiene uno o mas parametros
//botonEliminar.addEventlistener('click'.()=>eliminarParrafo('Hola mundo'))


const idInterval = setInterval(()=>{
    const hora = new Date()
    const formato = Intl.DateTimeFormat('es-AR',{
    hour:'2-digit',
    minute:'2-digit',
    second:'2-digit',
    hour12: false
})
 reloj.textContent = (formato.format(hora))
}, 1000)

console.log(new Date().getMonth())

const fecha = new Date()
console.log(fecha)
const opcionesFecha = {
    weekday:'long',
    year:'numeric',
    month:'long',
    day:'2-digit',
}
console.log(fecha.toLocaleDateString(undefined, opcionesFecha))



console.log(new Date().getHours())
console.log(new Date().getMinutes())
console.log(new Date().getSeconds())

//'long' (ej. "lunes"), 'short' (ej. "lun"), 'narrow' (ej. "L")
//'numeric' (ej. "2023"), '2-digit' (ej. "23")
//'numeric' (ej."1"), '2-digit' (ej. "01"), 'long' (ej. "enero"), 'short' (ej. "ene"), 'narrow' (ej. "E") 
//'numeric' (ej. "3"), '2-digit' (ej. "03")