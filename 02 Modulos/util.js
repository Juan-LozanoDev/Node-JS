const util = require('util');
const fs = require('fs');

// export NODE_DEBUG=desarrollo     //MacOs -- bash     //Se llaman variables de ambiente
// $env:NOMBRE_VARIABLE='valor'     //Powershell

const depurar = util.debuglog('desarrollo');        // Al definir una variable dentro del entorno de la terminal e indicarle que estamos en entorno de desarrollo
console.log('Log');
depurar('Depuracion')                               // Ejecuta lo que este en el entorno de desarrollo

