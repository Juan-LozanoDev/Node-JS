const fs = require('fs');

fs.readdir(__dirname, (error, archivos) => {        // Asincrono. Lee los archivos que hay en una carpeta y devuelve una lista con los archivos
    if(error) {console.log(`Error: ${error}`)}
    console.log(archivos)
});

console.log('Leyendo archivos...')