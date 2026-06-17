// Navegación limpia entre pantallas
function navigateTo(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));

    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

let yaCargo = false;

// Animación integrada: Niño avanza con saltos y la barra carga a la par
function iniciarAnimacion() {
    if (yaCargo) return;
    yaCargo = true;

    const nino = document.getElementById('nino-inicio');
    const barra = document.getElementById('progress-bar');
    const texto = document.getElementById('tap-text');

    texto.innerText = "¡Cargando tu aventura!";
    nino.classList.add('saltando');

    let progreso = 0;

    const temporizador = setInterval(() => {
        progreso += 1;
        barra.style.width = progreso + '%';
        nino.style.left = (progreso * 0.8) + '%'; 

        if (progreso >= 100) {
            clearInterval(temporizador);
            nino.classList.remove('saltando');
            
            setTimeout(() => {
                navigateTo('screen-2');
            }, 400);
        }
    }, 35);
}

// ==================================================
// SISTEMA INTERACTIVO DE MEMORIA COMPLETA (CARA 2 y 3)
// ==================================================

// Se ejecuta automáticamente al arrancar la aplicación
document.addEventListener("DOMContentLoaded", () => {
    cargarTareasGuardadas();  // Carga Cara 2 (Libreta Pororo)
    cargarChecksGuardados();  // Carga Cara 3 (Lunes a Viernes)
});

// Función para agregar tareas nuevas a tu gusto (Cara 2)
function agregarTareaNota() {
    const input = document.getElementById('task-input');
    const textoTarea = input.value.trim();

    if (textoTarea !== "") {
        let tareas = JSON.parse(localStorage.getItem("tareasEscuela")) || [];
        
        tareas.push(textoTarea);
        localStorage.setItem("tareasEscuela", JSON.stringify(tareas));
        
        cargarTareasGuardadas();
        input.value = "";
    } else {
        alert("Por favor, escribe una tarea para que el asistente pueda organizarla.");
    }
}

// Función que dibuja la lista de la Cara 2 y le añade la equis (❌) de borrado
function cargarTareasGuardadas() {
    const lista = document.getElementById('sticky-list');
    if (!lista) return;

    lista.innerHTML = ""; 

    let tareas = JSON.parse(localStorage.getItem("tareasEscuela")) || [];

    // Lista base por si el navegador está vacío al inicio
    if (tareas.length === 0) {
        tareas = ["Trabajo de matemáticas", "Folder de CyT", "Cuadro de arte"];
        localStorage.setItem("tareasEscuela", JSON.stringify(tareas));
    }

    tareas.forEach((tarea, index) => {
        const itemFila = document.createElement('li');
        itemFila.className = "sticky-item";

        const spanTexto = document.createElement('span');
        spanTexto.textContent = `${index + 1}. ${tarea}`;

        const botonEliminar = document.createElement('button');
        botonEliminar.className = "btn-delete-task";
        botonEliminar.textContent = "❌";
        botonEliminar.title = "Quitar tarea";

        // Al presionar la X, se quita la tarea
        botonEliminar.addEventListener("click", () => {
            eliminarTareaEspecifica(index);
        });

        itemFila.appendChild(spanTexto);
        itemFila.appendChild(botonEliminar);
        lista.appendChild(itemFila);
    });
}

// Función encargada de quitar la tarea seleccionada de la memoria (Cara 2)
function eliminarTareaEspecifica(index) {
    let tareas = JSON.parse(localStorage.getItem("tareasEscuela")) || [];
    tareas.splice(index, 1); 
    localStorage.setItem("tareasEscuela", JSON.stringify(tareas));
    cargarTareasGuardadas(); 
}

// ==================================================
// CONTROL DE GUARDADO PERMANENTE - PENDIENTES (CARA 3)
// ==================================================

// Función que guarda si el cuadrito está marcado (true) o desmarcado (false)
function guardarChecks() {
    const dias = ["lunes", "martes", "miercoles", "jueves", "viernes"];
    let estadosChecks = {};

    // Escaneamos el estado de cada interruptor
    dias.forEach(dia => {
        const checkbox = document.getElementById(`check-${dia}`);
        if (checkbox) {
            estadosChecks[dia] = checkbox.checked;
        }
    });

    // Subimos la configuración de la semana a la memoria del celular
    localStorage.setItem("checksEscuela", JSON.stringify(estadosChecks));
}

// Función que lee los cuadritos guardados y los vuelve a activar en pantalla
function cargarChecksGuardados() {
    const estadosChecks = JSON.parse(localStorage.getItem("checksEscuela"));
    
    if (estadosChecks) {
        const dias = ["lunes", "martes", "miercoles", "jueves", "viernes"];
        
        dias.forEach(dia => {
            const checkbox = document.getElementById(`check-${dia}`);
            if (checkbox && estadosChecks[dia] !== undefined) {
                checkbox.checked = estadosChecks[dia];
            }
        });
    }
}
