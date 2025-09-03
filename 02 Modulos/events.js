const events = require('events');

const emisor = new events.EventEmitter();

emisor.on('language', (language, framework) => {
    console.log(`El lenguaje de programacion es ${language} y el framework es ${framework}`);
});

emisor.emit('language', 'JavaScript', 'Express');
emisor.emit('language', 'Python', 'Flask');
emisor.emit('language', 'Java', 'Spring');

// Crea la clase instanciada events.EventEmitter() en la constante emitter. Después crea el método emisor.on() que te 
// permita escuchar al evento 'data', este llama a un callback con el argumento data y lo imprime en la consola. 
// En la línea siguiente emite el evento 'data' con el argumento 'Visitar Parques Nacionales'.

// const events = require('events');
// const emitter = new events.EventEmitter();

// emitter.on('data', data => {
//     console.log(data);
// });

// emitter.emit('data', 'Visitar Parques Nacionales');