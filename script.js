// ====== Clases ======
//clase que representa una tarea individual
class Tarea {
    constructor(id, descripcion, completado = false, limite = null) {
        this.id = id; //#id de la tarea
        this.descripcion = descripcion; //texto descriptivo de la tarea
        this.completado = completado; //estado de la tarea
        this.limite = limite; //fecha y hora limite (opcional)
    }
}
//clase que administra el conjunto de tareas
class administrarTarea {
    tareas = []; //arreglo interno donde se guardan las tareas

    //carga de tareas desde API externa con uso de Async/Await
    async cargarTareas() {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");//ruta API

            //Manejo del error si es que hay coneccion con API server
            if (!response.ok) {
                throw new Error(`Error HTTP ${response.status}`);
            }
            // Transformar datos recibidos en objetos Tarea
            const data = await response.json();
            this.tareas = data.map(({ id, title, completed }) => new Tarea(id, title, completed));
            this.salvarLocalStorage(); // Guardar en LocalStorage
            return this.tareas;

            //manejo del error en caso de perder coneccion con API
        } catch (error) {
            const msg = `⚠️ No se pudieron cargar tareas: ${error.message}`;
            console.error(msg); // ✅ error se verá en consola
            mostrarNotificacion(msg, 0); // ✅ error se verá en pantalla
            return [];
        }
    }

    //metodo de agregar una nueva tarea con Async/await
    async agregarTarea(descripcion, limite = null) {//genera id unico / usa tiempo actual
        const id = Date.now();// Esto asegura que cada tarea tenga un identificador distinto.
        const tarea = new Tarea(id, descripcion, false, limite);//crea nuevo objeto /id-descripcion-estado-tiempo
        this.tareas.push(tarea);//agrega tarea al final del arreglo
        this.salvarLocalStorage();//guardar en localstorage

        await this.guardarTarea(tarea);//simula guardado en server remoto
        return tarea;// 6. Devuelve la tarea recién creada para que pueda ser usada en el DOM.

    }
    //funcion asincrona guardar en servidor (POST)
    async guardarTarea(tarea) {//funcion asincrona para agregar las tareas desde API
        const response = await fetch("https://jsonplaceholder.typicode.com/todos", {//peticion al seridor API
            method: "POST",//crear recurso
            headers: { "Content-Type": "application/json" },//indica que el cuerpo es JSON
            body: JSON.stringify(tarea)//tarea convertida a JSON
        });

        if (!response.ok) {//verifica si la respuesta fue exitosa [status 200-299]
            //si no lo fue muestra error en consola y devuelve null
            console.error("Error al guardar tarea:", response.status);
            return null;
        }
        //si la respuesta es correcta convierte el cuerpo a JSON
        const data = await response.json();
        //muestra en consola lo que devolvio el servidor [simulado]
        console.log("Respuesta del servidor:", data);
        //Devuelve los datos recibidos para que puedan usarse en el resto del programa.
        return data;
    }

    //funcion eliminar tarea por id
    //busca la tarea en el arreglo interno usando el id
    eliminarTarea = id => {
        const tarea = this.tareas.find(t => t.id === id);
        //si no existe el id finaliza el ciclo y se sale
        if (!tarea) return;

        // Confirmación del usuario antes de eliminar
        const confirmar = confirm(`¿Seguro que deseas eliminar la tarea: "${tarea.descripcion}"?`);
        //si el usuario cancela, se finaliza y no se elimina
        if (!confirmar) return;

        // Si existe un contador activo, detenerlo
        const li = document.querySelector(`li[data-id="${id}"]`);
        if (li && li.dataset.intervaloId) {
            clearInterval(li.dataset.intervaloId);
        }

        // Eliminar de la lista interna
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.salvarLocalStorage();

        // Mostrar notificación al usuario
        mostrarNotificacion(`🗑️ Tarea eliminada: "${tarea.descripcion}"`);

        // Mostrar en consola para depuracion
        console.log(`Tarea eliminada:`, tarea);
    };

    // Método para editar la descripción de una tarea existente
    editarTarea = (id, nuevaDescripcion) => {
        //Buscar la tarea en el arreglo interno por su id
        const tarea = this.tareas.find(t => t.id === id);
        //Pedir confirmación al usuario antes de modificar
        const confirmar = confirm(`¿Seguro que deseas editar la tarea: "${tarea.descripcion}"?`);
        if (!confirmar);//si cancela no se modificara
        tarea.descripcion = nuevaDescripcion;
        //Guardar el nuevo estado en LocalStorage
        this.salvarLocalStorage();
        //Mostrar notificación visual al usuario
        mostrarNotificacion(`Tarea modificada a la tarea: "${tarea.descripcion}"`);
    };
    //guardar todas la tareas en el LocalStorage
    salvarLocalStorage = () => {
        // Convierte el arreglo de tareas a JSON y lo guarda bajo la clave "tareas"
        localStorage.setItem("tareas", JSON.stringify(this.tareas));
    };
    // Obtener todas las tareas (devuelve una copia del arreglo interno)
    getAllTasks = () => [...this.tareas];
};

//DOM + Eventos [Referencias a elementos del DOM]
//Captura el formulario donde se ingresan las tareas
const form = document.getElementById("tareaForm");
//Captura el campo de texto donde el usuario escribe la descripción de la tarea
const input = document.getElementById("tareaInput");
//Captura el campo de fecha/hora límitepara la tarea
const deadlineInput = document.getElementById("tareaDeadline");
//Captura la lista <ul> o <ol> donde se van a renderizar las tareas
const list = document.getElementById("tareaList");
//Captura el botón que agrega la tarea
const addBtn = document.getElementById("agregarTarea");

// 6. Crea una instancia de la clase administrarTarea que maneja la logica interna
const manager = new administrarTarea();
// Se crea una instancia del administrador de tareas, que maneja toda la lógica interna.

// Función para mostrar una tarea en la lista
const renderTarea = ({ id, descripcion, limite }) => {
    //Crear un elemento <li> que representará la tarea en la lista
    const li = document.createElement("li");
    li.dataset.id = id;//Guardar el ID de la tarea en un atributo personalizado (data-id)

    //Crear un <span> para mostrar la descripción de la tarea
    const span = document.createElement("span");
    span.textContent = descripcion; // Asignar el texto de la tarea

    //Crear botón de edición
    const editBtn = document.createElement("button");
    editBtn.textContent = "Editar";       // Texto visible en el botón
    editBtn.dataset.action = "edit";      // Guardar acción en atributo personalizado

    //Crear botón de eliminación
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";   // Texto visible en el botón
    deleteBtn.dataset.action = "delete";  // Guardar acción en atributo personalizado

    //Agregar todos los elementos dentro del <li>
    li.append(span, editBtn, deleteBtn);

    //Insertar el <li> dentro de la lista principal en el DOM
    list.appendChild(li);

    //Si la tarea tiene fecha límite, iniciar el contador regresivo
    if (limite) iniCuentaRegresiva(li, limite);
};

//Funciones asincrónicas

// Renderizar con retardo (simulación de carga)
const retardoRenderTarea = (tarea, retardo = 1000) => {
    //Usamos setTimeout para esperar "retardo" milisegundos
    setTimeout(() => {
        //Después del tiempo de espera, se llama a renderTarea que construye el <li> y lo agrega a la lista en el DOM
        renderTarea(tarea);
        //Se muestra en consola un mensaje indicando que la tarea fue agregada con ese retardo
        console.log(`Tarea "${tarea.descripcion}" agregada con retardo de ${retardo}ms`);
    }, retardo);
};

// Mostrar notificación en pantalla
const mostrarNotificacion = (msg, retardo = 0) => {
    //Usamos setTimeout para esperar "retardo" milisegundos antes de mostrar la notificación
    setTimeout(() => {
        //Creamos un <div> que contendrá el mensaje
        const notif = document.createElement("div");
        notif.textContent = msg;              // Texto de la notificación
        notif.classList.add("notificacion");  // Clase CSS para estilos

        //Insertamos el <div> en el <body> del documento
        document.body.appendChild(notif);

        //Después de 3 segundos, eliminamos la notificación automáticamente
        setTimeout(() => notif.remove(), 3000);
    }, retardo);
};

// Contador regresivo con fecha/hora real

const iniCuentaRegresiva = (li, limite) => {
    //Crear un <span> que mostrará el tiempo restante
    const regresivaSpan = document.createElement("span");
    regresivaSpan.classList.add("contador"); // Clase CSS para estilos
    li.appendChild(regresivaSpan);           // Insertar dentro del <li> de la tarea

    //Convertir el límite recibido (string) en un objeto Date
    const targetDate = new Date(limite);
    //Guardará el ID del setInterval para poder detenerlo después
    let intervaloId;

    //Función que calcula y actualiza el tiempo restante
    const actualizaRegresiva = () => {
        const now = new Date();        // Fecha/hora actual
        const diff = targetDate - now; // Diferencia en milisegundos

        // Si ya pasó el tiempo límite
        if (diff <= 0) {
            clearInterval(intervaloId);               // Detener el intervalo
            regresivaSpan.textContent = "⏰ Tiempo terminado"; // Mostrar mensaje
            li.classList.add("expirado");             // Marcar visualmente la tarea
            return;
        }

        // Calcular días, horas, minutos y segundos restantes
        const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diff / (1000 * 60)) % 60);
        const segundos = Math.floor((diff / 1000) % 60);

        // Mostrar el tiempo restante en el <span>
        regresivaSpan.textContent = `⏳ ${dias}d ${horas}h ${minutos}m ${segundos}s`;
    };

    //Ejecutar la primera actualización inmediatamente
    actualizaRegresiva();

    //Actualizar cada segundo con setInterval
    intervaloId = setInterval(actualizaRegresiva, 1000);

    //Guardar el ID del intervalo en el <li> para poder detenerlo si se elimina la tarea
    li.dataset.intervaloId = intervaloId;
};

// Listener para agregar tarea desde formulario
form.addEventListener("submit", async e => {
    e.preventDefault(); //Evita que el formulario recargue la página por defecto

    const value = input.value.trim();       //Obtiene el texto de la tarea
    const limiteValue = deadlineInput.value; //Obtiene la fecha límite (si se ingresó)
    //Si el campo está vacío, no hace nada
    if (!value) return;

    //Deshabilita el botón mientras se guarda la tarea
    addBtn.disabled = true;
    addBtn.textContent = "Guardando...";

    //Llama al método del administrador para crear y guardar la tarea
    const tarea = await manager.agregarTarea(value, limiteValue || null);

    //Renderiza la tarea con un pequeño retardo (simulación de carga)
    retardoRenderTarea(tarea);

    //Muestra notificación visual al usuario
    mostrarNotificacion("Nueva tarea agregada!");

    //Reactiva el botón y lo devuelve a su estado original
    addBtn.disabled = false;
    addBtn.textContent = "Agregar";

    //Limpia los campos del formulario para que queden listos
    input.value = "";
    deadlineInput.value = "";
});
// Listener para acciones en la lista (editar/eliminar)
list.addEventListener("click", e => {
    //Detecta el <li> más cercano al elemento clicado
    const li = e.target.closest("li");
    if (!li) return; // Si no hay <li>, salir

    //Obtiene el ID de la tarea desde el atributo data-id
    const id = Number(li.dataset.id);

    //Obtiene la acción desde el atributo data-action del botón clicado
    const action = e.target.dataset.action;
    if (!action) return; // Si no hay acción, salir

    //Según la acción, ejecuta el bloque correspondiente
    switch (action) {
        case "delete":
            //Eliminar tarea
            manager.eliminarTarea(id); // Lógica interna (actualiza arreglo y LocalStorage)
            li.remove();               // Elimina el <li> del DOM
            break;

        case "edit":
            //Editar tarea
            const tarea = manager.tareas.find(t => t.id === id); // Buscar tarea en memoria
            const nuevaDescripcion = prompt("Editar tarea:", tarea.descripcion); // Pedir nueva descripción
            if (nuevaDescripcion) {
                manager.editarTarea(id, nuevaDescripcion); // Actualizar en memoria y LocalStorage
                li.querySelector("span").textContent = nuevaDescripcion; // Actualizar en el DOM
            }
            break;
    }
});
// Inicialización
// Al cargar la página, traer tareas desde API y renderizarlas
(async () => {
    //Llama al método cargarTareas del administrador este método hace un fetch a la API y devuelve un arreglo de tareas
    const tareas = await manager.cargarTareas();

    //Recorre cada tarea y la renderiza en la lista del DOM
    tareas.forEach(renderTarea);
})();