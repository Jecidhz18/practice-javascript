// Array

// Declaracion

let myArray = []
let myArray2 = new Array()

console.log(myArray)
console.log(myArray2)

// Inicialización

myArray = [3]
myArray2 = new Array(3)

console.log(myArray)
console.log(myArray2)

myArray = [1, 2, 3, 4]
myArray2 = new Array(1, 2, 3, 4)

console.log(myArray)
console.log(myArray2)

myArray = ["Jecid", "Juan", "Miguel", "Paco", 37, false]
myArray2 = new Array("Jecid", "Juan", "Miguel", "Paco", 27, true)

console.log(myArray)
console.log(myArray2)

myArray2 = new Array(3)
myArray2[0] = "Jecid" 
myArray2[1] = "Juan"
myArray2[2] = "Miguel"

console.log(myArray2)

myArray = []
myArray[2] = "Juan"
// myArray[0] = "Miguel"
myArray[1] = "Jecid"

console.log(myArray)

// Metodos comunes

myArray = []

// push y pop

myArray.push("Jecid")
myArray.push("Juan")
myArray.push("Miguel")
myArray.push(34)

console.log(myArray)

console.log(myArray.pop())
myArray.pop()

console.log(myArray)

// shift y unshift
console.log(myArray.shift())
console.log(myArray)

myArray.unshift("Jecid", "Alberto")
console.log(myArray)

// length
console.log(myArray.length)

// clear
myArray = []
myArray.length = 0 //Alternativa
console.log(myArray)

// slice
myArray.push("Jecid", "Alberto", "Silva", "Hernandez", 27, true)

let myNewArray = myArray.slice(1, 3)
console.log(myArray)
console.log(myNewArray)

// splice
myArray.splice(1, 3)
console.log(myArray)

myArray = ["Jecid", "Alberto", "Silva", "Hernandez", 27, true]

myArray.splice(1, 2, "nueva entrada")
console.log(myArray)