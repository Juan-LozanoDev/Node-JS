const fs = require('fs');
const path = require('path');

let ls = path.join(__dirname, 'text.txt');
fs.readFile(ls, 'utf-8', (error, texto) => {
    if(error) {return console.log(`Error: ${error}`);}
    console.log(texto);
});

console.log(`Leyendo archivo...`)