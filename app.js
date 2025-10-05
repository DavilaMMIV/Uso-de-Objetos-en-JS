//Iniciamos con un arreglo para almacenar tareas

let tareas = [];

//funcion para mostrar el menu de opciones

function mostrarMenu(){
    return parseInt(prompt(`
        Opciones disponibles;
            1.- Agreagar tarea.
            2.- Eliminar tarea.
            3.- Ver todas las tareas.
            4.- Marcar tarea competlada.
            5.- Salir
            "Elige una opcion"
        `))
}

//funcion para agregar tarea

function agregarTarea(){
    let nombre = prompt("Introsuce el noimbre de la tarea ");
    if(nombre){
        //agregar una tarea
        let tarea = {
            nombre: nombre,
            completado: false
        };
        tareas.push(tarea);
        alert("La tarea se agrego de manera exitosa");

    }else{
        alert("El nombre de la tarea no puede estar vacio")
    }
}

//Funcion para eliminar tarea
function eliminarTarea(){
    if(tareas.length === 0){
        alert("No hay tareas para eliminar.");
        return;
    }

    let lista = "Tareas existentes:\n";
    tareas.forEach((tarea, index) => {
        lista += `${index + 1}.- ${tarea.nombre}\n`;
        }
    );

    let numero = parseInt(prompt(lista + "\nQue numero de tarea quieres eliminar:"));

    if(numero > 0 && numero <= tareas.length){
        let tareaEliminada = tareas.splice(numero - 1, 1); // elimina la tarea del arreglo
        alert(`La tarea numero "${tareaEliminada[0].nombre}" fue eliminada.`);
    } else {
        alert("Número de tarea inválido.");
    }
}

//funcion para ver todas las tareas

function verTareas(){
    if(tareas.length === 0){
        alert("No hay tareas en la lista");
    }else{
        let mensaje = "Lista de tareas ";
        tareas.forEach((tarea, index) => {
            mensaje+=`${index +1}.- ${tarea.nombre} [${tarea.completado  ? "Completada" : "Pendiente"}]\n`;
        });
        alert(mensaje); 
    }
}

//fucion tarea completada

function tareaCompletada(){
    let numero = parseInt(prompt("Introduce el numero de la tarea que se desea marcar como completada"));
    if(numero > 0 && numero <= tareas.length){
        tareas[numero -1].completado = true;
        alert(`La tarea "${tareas[numero-1].nombre} "ha sido marcada como completada.`);
    }else{
        alert("Numero de tarea invalido");
    }
}

//Funion para manjar el flujo de nuestro programa
function iniciarPrograma(){
    let continuar = true;

    while(continuar){
            let opcion= mostrarMenu();

            switch(opcion){
                case 1: 
                    agregarTarea();
                    break;
                case 2:
                    eliminarTarea();
                    break;
                case 3:
                    verTareas();
                    break;
                case 4:
                    tareaCompletada();
                    break;
                case 5:
                    alert("Saliendo del programa");
                    continuar = false;
                    break
                default:
                    alert("Opcion no valida. Intenta de nuevo");
            }
    }
    alert("Programa finalizado")


}

//Iniciar programa
iniciarPrograma();
