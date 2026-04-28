const botones = document.getElementsByClassName('boton')
const input = document.getElementById('maininput')

document.getElementById('agregarBtn').addEventListener('click', agregarTarea)
input.addEventListener('keypress', function(e){
    if(e.key === "Enter"){
        agregarTarea();
    }
})

function agregarTarea(){
    console.log('Inicia funcion agregar tarea')

    const textArea = input.value.trim()
    console.log(textArea)

    if(textArea === ""){
        console.error('texto vacio')
        return
    }

    crearTarea(textArea)
    input.value = ""

    console.log('Finaliza funcion agregar tarea')
}

function crearTarea(texto){
    console.log('Inicia funcion crear tarea')

    const li = document.createElement('li')
    li.textContent = texto

    li.addEventListener('click', () => {
        li.classList.toggle('completado')
    })

    const eliminar = document.createElement('span')
    eliminar.textContent = " X"
    eliminar.classList.add('eliminar')
    eliminar.addEventListener('click', (e) => {
        li.remove()
    })

    li.appendChild(eliminar)
}

