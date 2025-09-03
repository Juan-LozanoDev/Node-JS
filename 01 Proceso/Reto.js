
// Recibimos el argumento ingresado
const nombre = process.argv[2];

// En caso de no ingresar nombre, se cierra el programa
if(!nombre) {
    process.stdout.write(`No ingresaste un nombre, saliendo del programa...\n`);
    process.exit(1);
}

// Se solicita la edad del usuario
process.stdout.write(`Hola ${nombre} cuantos años tienes?\n`);

// Se recibe la edad del usuario
process.stdin.on('data', data => {
    const edad = Number(data);

    // En caso de no ser un numero, se cierra el programa
    if (isNaN(edad)) {
        process.stdout.write(`Ingresaste un valor incorrecto, saliendo del programa...\n`);
        process.exit(0);
    }

    // Se muestra el nombre y la edad del usuario
    process.stdout.write(`!${nombre}, tienes ${edad} años!\n`);
    process.exit();
});

process.on('exit', (code) => {
    process.stdout.write(`Aplicacion con codigo ${code} finalizada`)
})