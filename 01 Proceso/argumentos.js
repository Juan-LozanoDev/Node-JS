function obtenerValor (parametro) {
    const i = process.argv.indexOf(parametro);
    return process.argv[i + 1];
}

console.log(obtenerValor('install'));
console.log(obtenerValor('-D'));

// Simula como si fuera npm. cuando se ejecuta recibe los argumentos node '.\argumentos.js' install 'react' -D 'eslint'
// el process.argv recibe los argumentos y el indexOf indica el indice del parametro ingresado y retorna el siguiente argumento