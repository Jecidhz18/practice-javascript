// set

// Declaracion

let mySet = new Set()

// Inicializacion

mySet = new Set(["Juan", "Perez", "JuanP", 28, true, "juanp@gmail.com"])

console.log(mySet)

// Metodos comunes

// add y delete

mySet.add("https://juan.com/")
console.log(mySet)

mySet.delete("https://juan.com/")
console.log(mySet)

console.log(mySet.delete("Juan"))

// has

console.log(mySet.has("Perez"))
console.log(mySet.has("Juan"))

// size

console.log(mySet.size)

// Convertir un set a array

let myArray = Array.from(mySet)
console.log(myArray)

// Convertir un array a set

mySet = new Set(myArray)
console.log(mySet)

//

mySet.add("juanp@gmail.com")
mySet.add("juanp@gmail.com")
mySet.add("JuanP@gmail.com")
console.log(mySet)