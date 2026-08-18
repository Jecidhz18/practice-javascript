// Array

// Declaracion

let myArray = []
let myArray2 = new Array()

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

// sgift y unshift

console.log(myArray.shift())
console.log(myArray.unshift()) //