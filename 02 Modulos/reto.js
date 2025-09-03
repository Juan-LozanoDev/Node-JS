// 1. Crea un script donde realices lo siguiente: imprime en la consola el directorio del archivo actual, 
// imprime la arquitectura de la computadora, crea un servidor que renderice el texto "¡Hola, mundo!" y emite un evento personalizado cualquiera. 🧠

// 2. Intenta escribir el código de JS que ves en la consola. No tiene que ser perfecto! 🧑‍💻 

// 3. Compara tu solución con la solución incluida en los archivos descargables al inicio del curso y descubre que partes pudiste hacer de mejor manera.
// No te preocupes si encuentras métodos que no conocías, ya las conocerás! 🙌 Buenas habilidades! 🔥


const path = require('path');
const os = require('os');
const http = require('http');
const events = require('events')

const nombre_del_equipo = '127.0.0.1';
const port = 3000;

// Imprimir en consola el directorio del archivo actual
console.log(`Ruta del archivo:`, __filename);

// Imprimir la arquitectura de la computadora
console.log(`Arquitectura:`, os.arch())

// Crear un servidor que renderice el texto ¡Hola, mundo!
const servidor = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('¡Hola, mundo!');
})

servidor.listen(port, nombre_del_equipo, () => {
    console.log(`Servidor en ejecución en http://${nombre_del_equipo}:${port}`);
})

// Emitir un evento personalizado cualquiera
const emitter = new events.EventEmitter();

emitter.on('event', () => {
    console.log('Evento personalizado emitido!');
})
emitter.emit('event');