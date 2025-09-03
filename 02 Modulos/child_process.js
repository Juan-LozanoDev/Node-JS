const cp = require('child_process');

cp.exec('ls', (error, datos) => {
    if (error) {return console.log(`Error!`, error)}
    console.log(`stdout:`, datos)
})