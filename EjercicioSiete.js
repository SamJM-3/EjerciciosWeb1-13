let clave = "admin123";

function pedirContrasena() {
    return prompt("Ingrese la contraseña:");
}
function verificarContrasena(input) {
    if (input === clave) {
        return true;
    } else {
        return false;
    }
}

let intentos = 0;
let accesoConcedido = false;
while (intentos < 3 && !accesoConcedido) {
    let ingreso = pedirContrasena();
    
    if (verificarContrasena(ingreso)) {
        console.log("Acceso concedido.");
        accesoConcedido = true;
    } else {
        console.log("Contraseña incorrecta. Intento " + (intentos + 1) + " de 3.");
    }
    
    intentos++;
}
if (!accesoConcedido) {
    console.log("Acceso bloqueado. Ha excedido el número de intentos.");
}