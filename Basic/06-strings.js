// Strings

let myName = "Juan"
let greeting = "Hola, " + myName + "!"
console.log(greeting) // Imprime "Hola, Juan!"
console.log(typeof greeting) // Imprime "string"

//Longitud de un string
console.log(greeting.length) // Imprime 12

// Acceder a caracteres especificos
console.log(greeting[0]) // Imprime "H"
console.log(greeting[10]) // Imprime "!"

// Metodos comunes
console.log(greeting.toUpperCase()) // Imprime "HOLA, JUAN!"
console.log(greeting.toLowerCase()) // Imprime "hola, juan!"
console.log(greeting.indexOf("Hola"))
console.log(greeting.indexOf("Juan"))
console.log(greeting.indexOf("Manuel"))
console.log(greeting.includes("Hola"))
console.log(greeting.includes("Juan"))
console.log(greeting.includes("Manuel"))
console.log(greeting.slice(0, 9))
console.log(greeting.replace("Juan", "Manuel"))

// Template literals
let mensaje = `Hola, este es mi 
primer mensaje con template literals`

console.log(mensaje)
let email = "jecid@hotmail.com"
console.log(`Hola, ${myName}! Tu email es ${email}`) // Imprime "Hola, Juan!"

