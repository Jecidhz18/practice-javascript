// Console

// log
console.log("Hola, JavaScript!")

// Error
console.error("Este es un mensaje de error.")
console.error("Error al conectarsea la base de datos: ", new Error("Conexion fallida"))

//warn
console.warn("Este es un mensaje de advertencia.")

// info
console.info("Este es un mensaje de informacion adicional.")

// table
let data = [
    {name: "Juan", age: 37},
    {name: "Miguel", age: 28}
]
console.table(data)

// group 

console.group("usuario: ")
console.log("Nombre: Juan")
console.log("Edad: 28")
console.groupEnd()

console.log("asdasdasdasd")

// time

console.time("Tiempo de ejecucion1")

for (let i = 0; i < 10000; i++){
}

console.time("Tiempo de ejecucion2")

console.timeEnd("Tiempo de ejecucion1")

for (let i = 0; i < 10000; i++){
}

console.timeEnd("Tiempo de ejecucion2")

// assert

let age = 17
console.assert(age >= 18, "El usuario debe ser mayor de edad")

// count

console.count("click")
console.count("click")
console.count("clicks")
console.count("click")

// trade

function funcA(){
    funcB()
}

function funcB(){
    console.trace("Seguimiento de la ejecucion: ")
}

funcA()

// clear

// console.clear()