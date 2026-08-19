// function

function myFunct() {
    console.log("Hola soy una funcion!")
}

myFunct()

for(let i = 0; i < 5; i++){
    myFunct()
}

// con parametros


function myFuncWithParams(name){
    console.log(`hola, ${name}`)
}

myFuncWithParams("Juan")
myFuncWithParams("Orlando")

// Funciones Anonimas

const myFunct2 = function(name){
    console.log(`hola, ${name}`)
}

myFunct2("Juan Orlando")

// Arrow fuctions (forma mas resumida de escribir funciones)

const myFunct3 = (name) => {
        console.log(`hola, ${name}`)
}

const myFunct4 = (name) => console.log(`hola, ${name}`)

myFunct3("Juan Orlando Hernandez")
myFunct4("Juan Hernandez")

// Parametros

function sum(a, b){
    console.log(a + b)
}

sum(5, 10)
sum(5)
sum()

// Por defecto
function defaultSum(a = 0, b = 0){
    console.log(a + b)
}

defaultSum()
defaultSum(5)
defaultSum(5, 10)

// Retorno de valores

function mult(a, b){
    return a * b
}

let result = mult(5, 10)
console.log(result)

// Funciones anidadas

function extern(){
   console.log("Funcion externa")
   function intern(){
    console.log("Funcion interna")
   }
   intern()
}

extern()
//intern() error: fuera del scope 

// Funciones de orden superior

function applyFunc(func, param){
    func(param)
}

applyFunc(myFunct4, "Funcion de orden superior")

// for each

myArray = [1, 2, 3, 4]
mySet = new Set(["Juan", "Perez", "JuanP", 28, true, "juanp@gmail.com"])
myMap = new Map([
    ["name", "Juan"],
    ["email", "juanp@gmail.com"],
    ["age", 28]
])

myArray.forEach(function(value){
    console.log(value)
})

myArray.forEach((value) => console.log(value))

mySet.forEach((value) => console.log(value))
myMap.forEach((value) => console.log(value))

