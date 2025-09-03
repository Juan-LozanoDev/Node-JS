const fs = require('fs');

fs.appendFile('./text.txt', 'Esta es una nueva linea \n', error => {        //Agrega a un archivo en la ultima linea que este
    if(error) {return console.log(`Error: ${error}`);}
    console.log('Actualizado y guardado!')
});

console.log('Actualizando archivo...')