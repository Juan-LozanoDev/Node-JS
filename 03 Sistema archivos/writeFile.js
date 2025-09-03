const fs = require('fs');

const texto = `Este es
un texto modificado
que debe aparecer
en el text.txt`;

fs.writeFile('./text.txt', texto, error => {        // Crea o modifica un documento existente de manera asincrona
    if(error) {return console.log(`Error: ${error}`);};
    console.log('Guardado!');
});

console.log('Creando archivo');