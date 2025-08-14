let añoActual = 2025;

function pedirAñoNacimiento() {
    let añoNacimiento = prompt("Ingrese su año de nacimiento:");
    let edad = añoActual - añoNacimiento;
    clasificarEdad(edad);
}

const clasificarEdad = (edad) => {
    if (edad < 18) {
        console.log("Eres menor de edad");
    } else if (edad >= 18 && edad <= 59) {
        console.log("Eres adulto");
    } else {
        console.log("Eres adulto mayor");
    }
};
pedirAñoNacimiento();