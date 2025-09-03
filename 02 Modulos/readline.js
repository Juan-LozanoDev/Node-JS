const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.on('line', input => {
    console.log('Linea: ' + input);
})

rl.question('Cual es tu comida favorita\n', respuesta => {
    console.log('Te gusta comer pija con ' + respuesta)
    rl.close();
});

// Crea un programa que construya el camino de un archivo especifico contenido en la carpeta actual.

// Crea la constante rl con el valor de la función readline.createInterface con las propiedades de input y output con los valores 
// correspondientes de Standard I/O. En la siguiente línea llama al método rl.question(), en el pasa la pregunta '
// ¿Cuál es el nombre del archivo para generar la ruta?' y el callback con el argumento 'archivo' el cual imprima en la consola la unión 
// del camino de la carpeta actual y el nombre del archivo. Por ultimo finaliza el método rl.question() utilizando rl.close()


const path = require('path');

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

rl.question('¿Cuál es el nombre del archivo para generar la ruta?', archivo => {
    console.log(path.join(__dirname, archivo));
    rl.close();
});