const fs = require('fs');
const path = require('path');

//Obtener los argumentos
const args = process.argv.slice(2);
const command = args[0];

//Si no hay comando mostrar ayuda de los comandos
if (!command) {
    showHelp();
    process.exit(0);
};

//Directorio de los comandos
const commandsDir = path.join(__dirname, 'commands');

//Verificar si el comando existe
const commandPath = path.join(commandsDir, `${command.toLowerCase()}.js`);
if (!fs.existsSync(commandPath)) {
    console.error(`Comando "${command}" no reconocido.`);
    showHelp();
    process.exit(1);
};

//Ejecutar el comando

const commandModuler = require(commandPath);
const commandArgs = args.slice(1);

try {
    commandModuler(commandArgs);
} catch (error) {
    console.error(`Error al ejecutar el comando "${command}":`, error.message);
    process.exit(1);
};

// Función para mostrar ayuda
function showHelp() {
    console.log(`
    Comandos disponibles:
    - Add "Descripción de la tarea": Agrega una nueva tarea con la descripción dada.
    - Update ID "Nueva descripción": Actualiza la descripción de la tarea con el ID dado.
    - Delete ID: Elimina la tarea con el ID dado.
    - Done ID: Marca la tarea con el ID dado como "done".
    - List [status]: Lista todas las tareas, opcionalmente filtrando por estado (todo, in-progress, done).

    Ejemplos:
        node src/cli.js add "Comprar pan"
        node src/cli.js update 1 "Comprar pan y leche"
        node src/cli.js mark 2 done
        node src/cli.js list todo
    `);
};


