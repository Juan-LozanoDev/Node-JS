const path = require('path');

console.log(path.basename(__filename));
console.log(path.dirname(__dirname));

console.log(path.format({
    root: '/',
    name: 'archivo',
    ext: '.txt'
}))

console.log(path.join(__dirname, 'carpeta', 'archivo.js'));



// Crea la constante dir con el valor de 'rutas', la constante file con el valor de 'home.js'
//  y la constante ruta con el valor del resultado de unir con el método path.join el camino de la 
// carpeta actual en donde te encuentres, dir y file. Por último imprime en la consola el camino completo de 'home.js'

const dir = 'rutas';
const file = 'home.js';
const ruta = path.join(__dirname, dir, file);

console.log(ruta);