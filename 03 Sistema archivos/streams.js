const fs = require('fs');
const path = require('path');

const lorem = path.join(__dirname, '../lorem.txt');
const nuevo = path.join(__dirname, '../nuevo.txt');

const streamLeer = fs.createReadStream(lorem, 'utf-8');     // Lee el documento por secciones emitiendo un evento cada que lee una seccion
const streamWrite = fs.createWriteStream(nuevo, 'utf-8');   // Escribe un documento por secciones

streamLeer.on('data', data => {
    streamWrite.write(data);
});
