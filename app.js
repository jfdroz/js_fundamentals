// Hola mundo con JavaScript
// console.log("hola mundo 22");

//variables en JavaScript
// const nombreUsuario = "Juan";
// let edad = 22;
// const   tipoCarro, precioCarro;
tipoCarro = "bmw";
precioCarro = 100000;
// console.log(tipoCarro, precioCarro);

//tipos de datos primitivos
//string
const nombre = "Juan";

//number
const edad = 22;

//number
const precio = 100000;

//string
const tipoCarro = "bmw";

//boolean
const esMayor = true;
// console.log(nombre, edad, precio, tipoCarro, esMayor);

//null
// const nombreUsuario = null; 

//undefined
const nombreUsuario = undefined;


//console.log(nombre);

//operadores aritmeticos
const suma = 1 + 1;
const resta = 1 - 1;
const multiplicacion = 1 * 1;
const division = 1 / 1;

const modulo = 1 % 1;

// console.log (`La suma es: ${suma}`);
// console.log(`La resta es: ${resta}`);
// console.log(`La multiplicacion es: ${multiplicacion}`);
// console.log(`La division es: ${division}`);
// console.log(`El modulo es: ${modulo}`);

//operadores de comparacion
//igualdad
const esIgual = 1 === 1;
//distintidad
const esDistinto = 1 === 1;

//mayor
const esMayor = 1 > 1;

//menor
const esMenor = 1 < 1;

//mayor o igual
const esMayorIgual = 1 >= 1;

//menor o igual
const esMenorIgual = 1 <= 1;

//const.log(`es igual: ${esIgual}`);

//validar si es mayor de edad
const edadDelUsuario = 18;
if (edadDelUsuario >= 18) {
    console.log("es mayor de edad");
} else {
    console.log("es menor de edad");

    //operadores logicos 
    //AND &&
    //OR ||
    //NOT ! 

    //validar si es fin de semana
    const diaDeLaSemana = "domingo";
    
    if (diaDeLaSemana === "domingo" || diaDeLaSemana === "sabado") {
        console.log("es fin de semana");
    } else {
        console.log("es dia de semana");
    }