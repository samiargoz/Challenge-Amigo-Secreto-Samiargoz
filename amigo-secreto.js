/**Juego Amigo Secreto - Programa Alura Latam G9
 * Desarrollador: Samiargoz
 * El juego consiste en ingresar nombres de amigos para jugar amigo secreto
 * No puede ingresar numeros, ni nombres repetidos, ni caracteres especiales
 * Cada que ingrese un amigo debe aparecer en una lista
 * Cuando de clic en sortear amigo le saldra un amigo de manera aleatoria*/

// En este array estara la lista de amigos ingresada
const amigosSecretos = [];

const inputNombre = document.getElementById('amigo');
const botonAgregarAmigo = document.querySelector('.boton-agregar');
const botonSortearAmigo = document.querySelector('.boton-sortear');
const listaAmigoSecreto = document.getElementById('listaAmigos');
const resultadosAmigo = document.getElementById('resultado');
const buttonContainer = document.querySelector('.button-container');

/**
 * Función para Validar el nombre ingresado.
 * @param {string} nombre - El nombre a validar.
 * @returns {boolean} - Retorna true si el nombre es válido, false en caso contrario.
*/

//Solo permite letras y espacios
function validarNombre(nombre) {
    const regex = /^[a-zA-Z\s]+$/;
    
    // Convertir todos los nombres a minúsculas para una comparación sin distinción de mayúsculas/minúsculas.
    const nombreEstandarizado = nombre.trim().toLowerCase();
    const amigosEstandarizados = amigosSecretos.map(amigosSecretos => amigosSecretos.toLowerCase());

    //Validar campo vacio    
    if (nombre.trim() === '') {
        alert('Por favor, ingresa el nombre de un amigo para el juego.');
        return false;
    }
    
    //Validar nombres duplicados
    if (amigosEstandarizados.includes(nombreEstandarizado)) {
        alert('Este nombre ya ha sido ingresado. Por favor, ingrese un nombre diferente.');
        return false;
    }

    //Validar caracteres especiales y números
    if (!regex.test(nombre.trim())) {
        alert('El nombre no puede tener números ni caracteres especiales.');
        return false;
    }

    return true;
}

/**
 * Función para Convertir un string a formato de nombre propio.
 * @param {string} str - El string a convertir.
 * @returns {string} - El string convertido.
 */
function aNombrePropio(str) {
    // Si el string es vacío, retorna un string vacío.
    if (!str) return '';
    // Convierte la primera letra a mayúscula y el resto a minúscula.
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

//Función para actualizar la lista de amigos
//Limpia la lista actual y la reconstruye con los nombres del array amigosSecretos
function actualizarListaAmigos() {
    listaAmigoSecreto.innerHTML = '';
    amigosSecretos.forEach(amigosSecretos => {
        const li = document.createElement('li');
        li.textContent = amigosSecretos;
        
        const spanEliminar = document.createElement('span');
        spanEliminar.textContent = '❌'; 
        spanEliminar.className = 'boton-eliminar'; 
        
        spanEliminar.onclick = () => eliminarAmigo(amigosSecretos);
        
        li.appendChild(spanEliminar);
        listaAmigoSecreto.appendChild(li);
    });
}

/**
 * Función para eliminar un amigo de la lista.
 * @param {string} nombreAEliminar - El nombre a eliminar.
 */
function eliminarAmigo(nombreAEliminar) {
    const indice = amigosSecretos.indexOf(nombreAEliminar);
    if (indice > -1) {
        amigosSecretos.splice(indice, 1);
        actualizarListaAmigos();
    }
}

//Función que se ejecuta al hacer clic en el botón "Agregar amigo"*/
botonAgregarAmigo.onclick = () => {
    const nombre = inputNombre.value.trim();
    if (validarNombre(nombre)) {
        // Convertir el nombre a formato propio antes de agregarlo a la lista.
        const nombrePropio = aNombrePropio(nombre);
        amigosSecretos.push(nombrePropio);
        actualizarListaAmigos();
        inputNombre.value = '';
    }
};

//Incluir el nombre ingresado si se da enter
inputNombre.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        botonAgregarAmigo.click();
    }
});

//Funcion para realizar el sorteo del amigo secreto, muestra el resultado y deshabilita una vez sorteado
botonSortearAmigo.onclick = () => {
    if (amigosSecretos.length < 2) {
        alert('Se necesitan al menos dos amigos para realizar el sorteo.');
        return;
    }

    // Selecciona un amigo al azar de la lista
    const indiceAmigo = Math.floor(Math.random() * amigosSecretos.length);
    const amigoSecreto = amigosSecretos[indiceAmigo];
    
    // Limpia la lista de resultados y muestra el nombre del amigo secreto
    resultadosAmigo.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = `¡Felicidades! Tu amigo secreto es: ${amigoSecreto}`;
    resultadosAmigo.appendChild(li);

    // Deshabilita los botones para evitar nuevos sorteos o que se agreguen mas amigos.
    botonSortearAmigo.disabled = true;
    botonAgregarAmigo.disabled = true;
    inputNombre.disabled = true;

    // Crear el botón para "Jugar de Nuevo" una vez se sorteo amigo secreto
    const nuevoJuegoBoton = document.createElement('button');
    nuevoJuegoBoton.className = 'boton-sortear'; 
    nuevoJuegoBoton.innerHTML = `
        <img src="assets/play_circle_outline.png" alt="Ícono para sortear">
        Jugar de Nuevo
    `;
    
    // Reemplaza el botón de sortear por el de "Jugar de Nuevo".
    buttonContainer.innerHTML = '';
    buttonContainer.appendChild(nuevoJuegoBoton);

    // Asigna el evento de clic al nuevo botón para recargar la página.
    nuevoJuegoBoton.onclick = () => {
        window.location.reload();
    };
};
