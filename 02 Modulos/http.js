const http = require('http');

const nombre_del_equipo = '127.0.0.1';
const port = 3000;

const servidor = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('HOLA MUNDO');
});

servidor.listen(port, nombre_del_equipo, () => {
    console.log(`Sirviendo en http://${nombre_del_equipo}:${port}`);
})


// Crea el servidor 'app' con node.

// Crea la variable equipo con el valor '127.0.0.1', la variable puerto con el valor '3001'.
// Después crea el servidor 'app' con http, asigna el código de estado 200 y termina respondiendo en la web 'Mi primer servidor'.
// Posteriormente llama al servidor con el método listen el cual pasa tu variable PUERTO, equipo y una función flecha que imprime 
// en la consola 'Servidor activo en el puerto: ' y coloca la variable puerto.

// const http = require('http');
// const equipo = '127.0.0.1';
// const puerto = 3001;

// const app = http.createServer((req, res) => {
//     res.statusCode = 200;
//     res.end('Mi primer servidor');
// });

// app.listen(puerto, equipo, () => {
//     console.log(`Servidor activo en el puerto: ${puerto}`);
// });