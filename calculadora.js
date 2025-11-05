//Tarea: Subir el ejercico realizado en el video de la clase.
import readline from 'readline-sync';

function suma(a, b){
    return a + b;
}

function resta(a, b){
    return a - b;
}

function multiplicacion(a, b){
    return a * b;
}

function division(a, b){
    if(b == 0){
        console.log("No se puede dividir entre 0");
        return a;
    }
    return a / b;
}

console.log(".::Bienvenido a la calculadora::.");

let continuar = true;
let resultado = 0;
let usarResultado = false;

while(continuar){
    let a, b;

    if(!usarResultado){
        a = parseFloat(readline.question("Ingrese el primer número: "));
    } else {
        a = resultado;
        console.log("Usando resultado anterior:", a);
    }

    const operacion = readline.question("Elige una operación (+,-,*,/): ");
    b = parseFloat(readline.question("Ingrese el segundo número: "));

    switch(operacion){
        case '+':
            resultado = suma(a, b);
            break;
        case '-':
            resultado = resta(a, b);
            break;
        case '*':
            resultado = multiplicacion(a, b);
            break;
        case '/':
            resultado = division(a, b);
            break;
        default:
            console.log("Operación no válida");
            continue; 
    }

    console.log("Resultado:", resultado);

    const opcion = readline.question("Continuar con resultado (c), reiniciar (r), salir (s): ");

    if(opcion === 'c'){
        usarResultado = true;
    } else if(opcion === 'r'){
        usarResultado = false;
    } else if(opcion === 's'){
        continuar = false;
    }
}
