function pedirNotas() {
    let notaInicial = parseFloat(prompt("Ingrese la nota de la evaluación:"));
    evaluarNota(notaInicial);
}

function evaluarNota(nota) {
    if (nota >= 3.0) {
        console.log("Aprobaste la evaluación");
    } else {
        let recuperacion = parseFloat(prompt("Ingrese la nota de recuperación:"));
        if (recuperacion > 3.0) {
            console.log("Aprobaste en la recuperación");
        } else {
            console.log("Reprobaste la materia");
        }
    }
}
pedirNotas();