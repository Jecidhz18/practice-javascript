// loops o bucles

// for 
for (let i = 0; i < 5; i++){
    // codigo que se va repertir siempre y cuando la condicion del loop se cumpla
    console.log(`Hola ${i}`)
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8]

for (let i = 0; i < numbers.length; i++){
    console.log(`Elemento: ${numbers[i]}`)
}

// while

let i = 0
while (i < 5) {
    console.log(`Hola ${i}`)
    i++
}

//do while

console.log("--------------")
i = 6
do {
    console.log(`Hola ${i}`)
    i++
} while (i < 5)

// for of
myArray = ["Jecid", "Juan", "Miguel", "Paco", 37, false]

mySet = new Set(["Juan", "Perez", "JuanP", 28, true, "juanp@gmail.com"])

myMap = new Map([
    ["name", "Juan"],
    ["email", "juanp@gmail.com"],
    ["age", 28]
])

myString = "Hola JavaScript!"

for (let valor of myArray){
    console.log(valor)
}
console.log("------------------")
for (let valor of mySet){
    console.log(valor)
}
console.log("------------------")
for (let valor of myMap){
    console.log(valor)
}
console.log("------------------")
for (let valor of myString){
    console.log(valor)
}

// Buenas practicas

// Break

for (let i = 0; i < 10; i++){
    if(i == 5) continue
    else if (i == 6) break
    console.log(`Hola ${i}`)
}