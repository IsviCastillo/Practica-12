//For
console.log("Ejemplo 1:\n");
for (let i = 5; i >= 1; i--) {
    console.log("Iteracion numero:", i);
}

//While
console.log("\nEjemplo 2:\n");
let contador = 1;
while(contador <= 5){
    console.log("Contador:", contador);
    contador ++;
}

//Do While

console.log("\nEjemplo 3:\n");
let isOn = false;
do{
    console.log("Esta encendido? ", isOn);

}while(isOn == true);

//Bucle for ....of
console.log("\nEjemplo 4:\n");
const nombre = ["Daniel", "Lis", "Fernanda", "Martha", "Cristian","Elias","Elias","Pablo","Ixar"];
for(const nombres of nombre){
    console.log("Hola, ", nombre);
}
