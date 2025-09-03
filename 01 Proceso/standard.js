process.stdout.write('Como te llamas \n');
process.stdin.on('data', data => {
    let response = String(data).trim();
    if (response === 'no') {
        process.exit()
    }
    process.stdout.write(`Hola ${response}!\nDeseas continuar?`)
});



// Crea un programa que imprima en la consola 'Escribe -y para imprimir la arquitectura del computador' y en la siguiente línea 
// escribe una función que escuche al evento 'data' y llame a un callback con el argumento 'data' en donde se guarde en la variable 
// 'respuesta' la conversión del data en tipo String y escribe un condicional en el caso de que la respuesta sea '-y' se imprima la 
// arquitectura del proceso y termine el proceso, en caso de que no aplique el condicional simplemente finaliza el proceso.

process.stdout.write('Escribe -y para imprimir la arquitectura del computador\n');
process.stdin.on('data', data => {
    let respuesta = String(data).trim();
    if (respuesta === '-y') {
        process.stdout.write(process.arch);
    }
    process.exit();
});