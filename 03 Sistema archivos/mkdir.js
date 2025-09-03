const fs = require('fs');

const exists = fs.existsSync('nuevo');

if (!exists) {
    fs.mkdir('./nuevo', error => {
        if(error) {console.log(`Error: ${error}`)};
        console.log('Carpeta creada!');
    });
    console.log('Creando carpeta');
}

