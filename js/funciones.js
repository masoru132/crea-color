const formulario = document.querySelector("form");
const inputTexto = document.querySelector("input[type='text']");
const parrafoError = document.querySelector(".error");
const contenedor = document.querySelector("ul");

function gestionarBorrar(evento) {
    evento.target.removeEventListener("click", gestionarBorrar); // elimina el evento de click para evitar que se ejecute más de una vez
    evento.target.addEventListener("click", confirmarBorrar); // añade un nuevo evento de click para confirmar la eliminación
    let codigo = evento.target.innerText; // guarda el texto del elemento li que se ha hecho click
    let tiempo = 3; // inicia un contador de 3 segundos
    evento.target.innerText = `vuelva a hacer click para confirmar (${tiempo})`; // cambia el texto del li para indicar que se debe hacer click de nuevo para confirmar
   
    let timer = setInterval(() => { // inicia un temporizador que se ejecuta cada segundo
        tiempo--;
        evento.target.innerText = `vuelva a hacer click para confirmar (${tiempo})`; // actualiza el texto del li con el tiempo restante
       
        if (tiempo == 0) { // si el tiempo llega a 0
            clearInterval(timer); // detiene el temporizador
            evento.target.innerText = codigo; // restaura el texto original del li
            evento.target.addEventListener("click", gestionarBorrar); // vuelve a añadir el evento de click para que se pueda eliminar de nuevo
            evento.target.removeEventListener("click", confirmarBorrar); // elimina el evento de confirmación de borrado
        }
    }, 1000);
}

function confirmarBorrar(evento) {
    evento.target.remove(); // elimina el elemento li del DOM
}

function itemColor({ r, g, b }) {
    let li = document.createElement("li"); // crea un elemento li
    li.classList.add("color-item"); // le añade una clase para estilos  
    let codigo = [r, g, b].join(","); // crea el código de color en formato rgb uniendo los valores con comas
    li.innerText = codigo; // establece el texto del li como el código de color
    li.title = `rgb(${codigo})`; // establece el título del li para mostrar el código 
    li.style.backgroundColor = `rgb(${codigo})`; // establece el color de fondo del li con el código rgb

    li.addEventListener("click", gestionarBorrar);

    return li; // devuelve el elemento li creado
}

// Validación del formulario

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    //Si el campo está en blanco
    //tres números entre 0 y 255 seprados por comas

    parrafoError.classList.remove("visible");

    let msgError = "Debe escribir tres números";

    if (inputTexto.value.trim() != "") {
        let valores = inputTexto.value.trim().split(",").map(x => x == "" ? NaN : Number(x)); // divide el texto en comas y convierte cada parte a número, si está vacío lo convierte a NaN

        let valido = valores.length == 3; // verifica que haya exactamente tres valores

        if (valido) {
            let i = 0;
            while (valido && i < 3) { // verifica que cada valor sea un número entero entre 0 y 255
                valido = valores[i] - parseInt(valores[i]) == 0 && valores[i] >= 0 && valores[i] <= 255; //
                i++;
            }
            if (valido) { // si todos los valores son válidos
                let [r, g, b] = valores; // desestructura los valores en r, g, b
                contenedor.appendChild(itemColor({ r, g, b })); // crea un nuevo elemento de color y lo añade al contenedor
                return inputTexto.value = ""; // limpia el campo de texto
            }
        }
        msgError = "Debe escribir tres números entre 0 y 255 separados por comas";
    }
    parrafoError.innerText = msgError;
    parrafoError.classList.add("visible");
});