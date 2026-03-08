const prompt = require("prompt-sync")();
const {abrirArchivo, crearArchivo, borrarArchivo } = require("./manejarArchivos.js")

const menuPoemas =`
--------------------------------------
    Selecciona que quieres hacer
--------------------------------------
1.Abrir poema
2.Eliminar poema
3.Añadir poema
--------------------------------------
0. Para cerrar el programa
--------------------------------------
`;

async function iniciarMenu(){
while (true) {
    console.log(menuPoemas)
    const opcion = Number(prompt("Opción:"));

    if (opcion === 0) {
        console.log("¡Hasta luego!");
        break
    }

    if (opcion === 1) await abrirArchivo();
    else if (opcion === 2) await borrarArchivo();
    else if (opcion === 3) await crearArchivo();
    else {
        console.log("Opción no válida");
    }
    }
}

module.exports = {iniciarMenu};