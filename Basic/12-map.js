// Map

// Declaracion

let myMap = new Map()
console.log(myMap)

// Inicializacion

myMap = new Map([
    ["name", "Juan"],
    ["email", "juanp@gmail.com"],
    ["age", 28]
])
console.log(myMap)

// Metodos y propiedades

// set

myMap.set("alias", "Juanchi")
myMap.set("name", "Juan Orlando")
console.log(myMap)

// get

console.log(myMap.get("name"))
console.log(myMap.get("surname"))

// has

console.log(myMap.has("surname"))
console.log(myMap.has("age"))

// delete

myMap.delete("email")
console.log(myMap)

// keys, values y entries
console.log(myMap.keys())
console.log(myMap.values())

console.log(myMap.entries())

// size

console.log(myMap.size)

// clear

myMap.clear()
console.log(myMap)