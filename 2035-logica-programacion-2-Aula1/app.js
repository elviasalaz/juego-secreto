/*
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;



console.log(numeroSecreto);

function asignarTextoElemento(elemento,texto){
    let elementoHTML=document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario=parseInt(document.getElementById('valorUsuario').value);
   

    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`¡Felicidades! acertaste el número secreto en ${intentos} ${(intentos===1)? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else {
        //usuaio no acerto
        if(numeroDeUsuario > numeroSecreto){
        asignarTextoElemento('p','El número secreto es menor, intenta nuevamente!');
        
        }else{
        asignarTextoElemento('p','El número secreto es mayor, intenta nuevamente!');
        }
        intentos++;
        limpiarCaja();
    }  
    return;

}

function limpiarCaja(){

    document.querySelector('#valorUsuario').value = '';
}


function generarNumeroSecreto(){
    let numeroGenerado= Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length === numeroMaximo){
        asignarTextoElemento('p',`Ya se sortaron todos los numeros posibles!`);
       
    }else{
    //si el numero generado ya fue sorteado, volver a generar
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
            

        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${nu}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar la caja 
    limpiarCaja();

    //indicar mensaje de intervalo de numeros
    //generar un nuevo numero secreto
    //Inicializar intentos a 1
    condicionesIniciales();

    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
   

    
}

condicionesIniciales();

*/

/*
//Desafío 2. hora de practicar

//1. crear función
function saludo(){
    
    console.log("Hola, mundo!");
    return;

}

//2. Crear funcion con parametro
function saludoConNombre(nombre){
    console.log(`Hola, ${nombre}!`);
    return;
}


//3. crear función con retorno y parámetro
function recibeNumeroYRetorna(numero){
    console.log(`El número recibido es: ${numero*2}`);
    return numero*2;
}
//4. crear función que reciba 3 numeros y devuelva su promedio

function recibeTresNumerosYDevuelvePromedio(numero1, numero2, numero3){
    let promedio = (numero1 + numero2 + numero3) / 3;   
    console.log(`El promedio de los números es: ${promedio}`);
    return promedio;
}

//5. crear funcion, recibe 2 numeros y devuelve el mayor
function mayorDeDosNumeros(numero1, numero2){
    if(numero1 > numero2){
        console.log(`El número mayor es: ${numero1}`);
        return numero1;
    }else{
        console.log(`El número mayor es: ${numero2}`);
        return numero2;
    }
}       

//6. crear función que recibe un número multiplicado por si mismo
function multiplicaPorSiMismo(numero){
    console.log(`El número multiplicado por sí mismo es: ${numero * numero}`);
    return numero * numero;
}   

saludo();
saludoConNombre("Juan");    
recibeTresNumerosYDevuelvePromedio(5, 10, 15);
recibeNumeroYRetorna(10);
mayorDeDosNumeros(5, 10);
multiplicaPorSiMismo(4);
*/
/*
//Desafío 3. Hora de practicar.
//1. Función indice de masa corporal
function indiceDeMasaCorporal(peso, altura){
    let imc = peso / (altura * altura);
    console.log(`Tu índice de masa corporal es: ${imc.toFixed(2)}`);
    return imc;
}

// 2. funcion para calcular un valor factorial

function calcularFactorial(numero){
    if(numero < 0){
        console.log("El número debe ser mayor o igual a 0");
        return;
    }
    let factorial = 1;
    for(let i = 1; i <= numero; i++){
        factorial *= i;
    }
    console.log(`El factorial de ${numero} es: ${factorial}`);
    return factorial;
}

//3. convertir valor en dolares
function convertirADolares(valor, tipoDeCambio){
    let dolares = valor / tipoDeCambio;
    console.log(`El valor en dólares es: ${dolares.toFixed(2)}`);
    return dolares;
}

4//calcular area y perimetro de un rectangulo
function calcularAreaYPerimetroRectangulo(base, altura){
    let area = base * altura;
    let perimetro = 2 * (base + altura);
    console.log(`El área del rectángulo es: ${area}`);
    console.log(`El perímetro del rectángulo es: ${perimetro}`);
    return { area, perimetro };
}

//5 . calcular el area y perimetro de un circulo
function calcularAreaYPerimetroCirculo(radio){
    const pi = Math.PI;
    let area = pi * (radio * radio);
    let perimetro = 2 * pi * radio;
    console.log(`El área del círculo es: ${area.toFixed(2)}`);
    console.log(`El perímetro del círculo es: ${perimetro.toFixed(2)}`);
    return { area, perimetro };
}

//6. mostrar tabla de multiplicar de numero dado como parametro
function mostrarTablaMultiplicar(numero){
    console.log(`Tabla de multiplicar del ${numero}:`);     
    for(let i = 1; i <= 10; i++){
        console.log(`${numero} x ${i} = ${numero * i}`);
    }   

}
indiceDeMasaCorporal(70, 1.75);
calcularFactorial(5);
convertirADolares(1000, 4.80);
calcularAreaYPerimetroRectangulo(5, 10);
calcularAreaYPerimetroCirculo(7);
mostrarTablaMultiplicar(5);
*/

//DEsafio 4. Hora de practicar

//1. crear una lista vacia

let listaGenerica=[];

//2. agregar una lista de lenguajes de programacion
let lenguajesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

//3. agregar un lenguaje de programacion a la lista

lenguajesDeProgramacion.push('Java', 'Ruby','Golang');

//4. agregar funcion donde se muestre en consola todos los elementos de la lista lenguajes de programacion
function mostrarLenguajes(){
    for(let i = 0; i < lenguajesDeProgramacion.length; i++){
        console.log(lenguajesDeProgramacion[i]);
   
    }
}
    mostrarLenguajes();

//5. agregar funcion que muestre lenguajes de programación en orden inverso
function mostrarLenguajesInverso(){
    for (let i= lenguajesDeProgramacion.length - 1; i >= 0; i--) {      
        console.log(lenguajesDeProgramacion[i]);  
    }           
}

mostrarLenguajesInverso();

//6. calcular el promedio de una lista de numeros

function calcularPromedio(listaNumeros){
    let promedio = 0;
    let suma = 0;
    for(let i = 0; i < listaNumeros.length; i++){
        suma += listaNumeros[i];
    }   

   promedio = suma / listaNumeros.length;
   return promedio;
}


console.log(calcularPromedio([1, 2, 3, 4, 5]));

//7. funcion que devuelva el numero mayor y menor de una lista de numeros
function numeroMayorYMenor(listaNumeros){
    let numeroMayor = listaNumeros[0];
    let numeroMenor = listaNumeros[0];
    for (let i=0; i < listaNumeros.length; i++) {
        if (listaNumeros[i]>numeroMayor) { 
            numeroMayor = listaNumeros[i];
        }
        if (listaNumeros[i]<numeroMenor) { 
            numeroMenor = listaNumeros[i];
        }
    
}
   console.log(`El número mayor es: ${numeroMayor}`);
   console.log(`El número menor es: ${numeroMenor}`);
}
let listaNumeros = [30,20,10,50,40];
numeroMayorYMenor(listaNumeros);


//8. funcion que reciba la suma de todos los elementos de una lista

function sumaDeElementos(numeros){
    let suma = 0;
    for(let i = 0; i < numeros.length; i++){
        suma += numeros[i];
    }
    return suma;
}
let numeros=[15,8,25,5,12];
let suma= sumaDeElementos(numeros);
console.log(`La suma de los elementos de la lista es: ${suma}`);


//9. funcion que devuelva la posision de un elemento en una lista pasado como parametro
function posicionElemento(lista, elemento){ 
  for(let i=0; i< lista.length; i++){
        if(lista[i] === elemento){      
    return i;        
        }  
    }
    return -1; // Si el elemento no se encuentra, devuelve -1 
}
console.log(posicionElemento(['a', 'b', 'c', 'd', 'e'], 'c'));

//10. funcion que reciba dos listas de números del mismo tamaño y devuelva una lista con la suma de los elementos en la misma posición
function sumaDeListas(lista1, lista2){
    if(lista1.length !== lista2.length){
        console.log("Las listas deben tener el mismo tamaño");
        return;
    }
    let listaSuma = [];
    for(let i = 0; i < lista1.length; i++){
        listaSuma.push(lista1[i] + lista2[i]);
    }
    return listaSuma;
}
console.log(sumaDeListas([1, 2, 3], [4, 5, 6]));

//11. crea una función que reciba una lista de numeros y devuelva una nueva lista con el cuadrado de cada numero
function listaAlCuadrado(listaNumeros){
    let listaCuadrado = listaNumeros.map(numero => numero * numero);
    return listaCuadrado;
}   
console.log(listaAlCuadrado([1, 2, 3, 4, 5]));  