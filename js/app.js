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

const botonEliminar = document.querySelector('#btnEliminar')
const formularioTarea = document.querySelector('#formTarea')

botonEliminar.addEventListener('click', eliminarParrafo)
formularioTarea.addEventListener('submit', crearTarea)
//como llamar a una funcion si tiene uno o mas parametros
//botonEliminar.addEventlistener('click'.()=>eliminarParrafo('Hola mundo'))