const fs = require('fs');

// Sync
const ls = fs.readdirSync(__dirname);   // Ver archivos que hay en una carpeta
console.log(ls)

// Async
fs.readdir(__dirname, (err, ls) => {    // Ver archivos que hay en una carpeta de manera asincrona
    console.log(ls);
});


// Sync
const archivo = __dirname + '/os.js';
const stats = fs.statSync(archivo)
console.log(stats.isFile());
console.log(stats);

// Async
fs.stat(archivo, (err, stats) => {      // Ver estadisticas de un archivo
    console.log(stats.isFile());
    console.log(stats)
})




//Crea una instrucción que lea el directorio __dirname+'/app27' utilizando fs, incluye un callback que tome los 
// argumentos 'err' y 'files' y si existe un error retorne en la consola el error, en caso contrario que imprima el directorio.

// const fs = require('fs');
// fs.readdir(__dirname + '/app27', (err, files) => {
//     if (err) {
//         return console.log(err);
//     } 
//     console.log(files);
// });