const { exec } = require("child_process");
const prompt = require("prompt-sync")();
const path = require("path");
const fs = require("fs/promises");

async function verificarExistencia(ruta) {
    try {
        await fs.access(ruta);
        return true    
    }catch (err){
        return false    
    }
}

async function listarPoemas() {
    try{
        const carpeta = path.join(__dirname, "..", "poemas");
        const archivos = await fs.readdir(carpeta);
        let lista ="------ Los poemas guardados son ------\n";

        archivos.forEach(e => {
                lista += e +"\n";
        });
        console.log(lista)
    }catch(err){
        throw err
    }
}

async function abrirArchivo() {
    try{
        await listarPoemas();
        const nombrePoema = prompt("¿Cual es el nombre del poema? Recuerde poner la extencion del tipo de archivo (.txt): ").trim();
        const ruta = path.join(__dirname, "..",'poemas', `${nombrePoema}`);
        if(await verificarExistencia(ruta)){
            exec(`start "" "${ruta}"`);
            console.log(`\nEl poema "${nombrePoema}" se abrio.`);
        }
        else console.log("----------------------------------\nNo existe un poema con ese nombre.")
    }catch(err){
        console.error(`El poema ${nombrePoema} no pudo abrir.`);
    }
}

async function crearArchivo() {
    try{
        const nombre = prompt("¿Cual es el nombre del poema?: ").trim();
        const ruta = path.join(__dirname, "..", "poemas", `${nombre}.txt`);

        if(!(await verificarExistencia(ruta))){
            const contenido = prompt("¿Cual es el contenido del poema?: ");
            await fs.writeFile(ruta, contenido);
        }else console.log(`Ya existe un archivo con el nombre: "${nombre}"`)

    }catch(err){
        console.error("No se pudo crear el archivo")
    }
}

async function borrarArchivo(){
    await listarPoemas();
    const nombre = prompt("¿Cual es el nombre de archivo que deseas eliminar? Recuerde poner la extencion del tipo de archivo (.txt)").trim();
    const ruta = path.join(__dirname, "..", "poemas", nombre);

    try {
        if(verificarExistencia(ruta)){
            await fs.unlink(ruta);
            console.log('Archivo eliminado con éxito');        
        }
        else console.log(`El archivo ${nombre} no existe`);
    }catch (err){
        console.log('No se pudo eliminar el archivo');
    }
};

module.exports = {abrirArchivo, crearArchivo, listarPoemas, borrarArchivo};