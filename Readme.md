Demostración funcional de la aplicación de tareas
    1. Ingreso de una nueva tarea
        - El usuario escribe la descripción en el campo de texto.
        - Opcionalmente, selecciona una fecha límite en el campo de fecha.
        - Presiona el botón Agregar.
        - La aplicación:
        - Deshabilita el botón y muestra “Guardando…”.
        - Crea la tarea en el administrador (manager.agregarTarea).
        - Renderiza la tarea en la lista con un pequeño retardo simulado.
        - Muestra una notificación verde: “Nueva tarea agregada!”.
        - Reactiva el botón y limpia los campos.

    2. Visualización de la tarea en la lista
        - Cada tarea aparece como un bloque con:
        - La descripción.
        - Botón Editar (naranja).
        - Botón Eliminar (rojo).
        - Si tiene fecha límite, aparece un contador ⏳ que muestra el tiempo restante.
        - Si la tarea vence, se marca con fondo rojo claro y texto destacado, además de mostrar “⏰ Tiempo terminado”.

    3. Edición de una tarea
        - El usuario hace clic en el botón Editar.
        - Se abre un prompt con la descripción actual.
        - El usuario escribe la nueva descripción.
        - La aplicación:
        - Actualiza la tarea en memoria (manager.editarTarea).
        - Cambia el texto en el DOM.

    4. Eliminación de una tarea
        - El usuario hace clic en el botón Eliminar.
        - La aplicación:
        - Borra la tarea del administrador (manager.eliminarTarea).
        - Elimina el <li> correspondiente de la lista.

    5. Carga inicial al abrir la página
        - Al cargar la aplicación, se ejecuta la función de inicialización:
        - Llama a manager.cargarTareas() para traer las tareas desde la API.
        - Renderiza todas las tareas en la lista automáticamente.

------------------------------------------------------------------------------------------------
------------------------------------------------------------------------------------------------    Al abrir la aplicación, automáticamente se cargan las tareas desde la API y se muestran en la lista. Cada tarea aparece con su descripción, botones de edición y eliminación, y solo si tiene fecha límite, un contador regresivo.

Se puede escribir y agregar una nueva area , como por ejemplo ‘Estudiar JavaScript’.
Si quiero, puedo asignarle una fecha límite lo que es totalemnte opcional. Luego presiono 
el botón Agregar, el botón se desactiva y muestra ‘Guardando…’. Después de un breve retardo, la tarea aparece en la lista y se muestra una notificación verde indicando que fue agregada con éxito devolviendo el estado inicila al boton guardar

Se pueden editar las tareas creadas por el usuario y las que trae de la API. solo presionando el botón Editar que esta al cotado de la tarea, se depliega un Prompt con la descripción actual desde alli se debe sobreescribir la descripcion a la que se desea cambiar, por ejemplo ‘Estudiar JavaScript avanzado, con esto la aplicación actualiza la tarea en memoria y también en la interfaz.

Si lo qu ese desea es eliminar una tarea, simplemente se presiona el botón Eliminar el cual tambien esta a un costado de la descripcion. La aplicación la borra de la lista y del administrador de tareas.

Cuando una tarea llega a su fecha límite, el contador muestra ‘⏰ Tiempo terminado’ y la tarea se marca en rojo con un efecto visual de parpadeo. Esto permite identificar rápidamente las tareas vencidas.

Finalmente, si se recarga la página, las tareas se vuelven a cargar automáticamente desde la API, asegurando que la aplicación siempre muestre el estado actual.

En caso de no tener acceso a internet o la ruta de la API este erronea o no dispopnible se mostrara un error en consola y al usuario que la coneccion con servidor ha fallado, la falla no inhabilita la aplicacion ya que tiene implementado LocalStorage para guardar las tareas que el usuario vaya ingresando de manera local para subirlas al server una vez se reponga la coneccion.

Cabe mencionar que se esta utilizabdo una API de jsonplaceholder la cual trae tareas aleatorias. las cuales no cuentan con el dato de fecha y hora por ende no se mostrararn esos parametros al ser cargadas.
# TaskFlow-M-5
