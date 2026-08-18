//Operadores

//Operadores aritméticos
let a = 5
let b = 10
console.log(a + b) // Suma
console.log(a - b) // Resta
console.log(a * b) // Multiplicación
console.log(a / b) // División
console.log(a % b) // Módulo
console.log(a ** b) // Exponente

a++ // Incremento
console.log(a)

b-- // Decremento
console.log(b)

//Operadores de asignación
let c = 2
console.log(c)

c += 2 // c = c + 3
console.log(c)

c -= 2
c += 2
c /= 2
c *= 2
c %= 2
c **= 2


//Operadores de comparacion
console.log(a > b) // Mayor que
console.log(a < b) // Menor que

console.log(a >= b) // Mayor o igual que
console.log(a <= b) // Menor o igual que

console.log(a == b) // Igual que
console.log(a != b) // Diferente que

console.log(a === b) // Estrictamente igual que
console.log(a !== b) // Estrictamente diferente que

console.log(undefined == null) // true
console.log(undefined === null) // false

//Truthy values (valores verdaderos)
// Todos los numeros positivos y negativos menos el cero
// Todoas las cadenas de texto que no esten vacias
// Todos los booleanos que sean true

//Falsy values (valores falsos)
// 0
// 0n
// null
// undefined
// NaN
// El boolean false
// Una cadena de texto vacia ""  

// Operadores Logicos

// and (&&)
console.log(5 > 10 && 15 > 20)
console.log(5 < 10 && 15 < 20)
console.log(5 < 10 && 15 > 20)
console.log(5 > 10 && 15 > 20 && 25 > 30)

// Or (||)
console.log(5 > 10 || 15 > 20)
console.log(5 < 10 || 15 < 20)
console.log(5 < 10 || 15 > 20)
console.log(5 > 10 || 15 > 20 || 25 > 30)

console.log(5 > 10 && 15 > 20 || 25 < 40)

// Not (!)
console.log(!true)
console.log(!false)
console.log(!(5 > 10))
console.log(!(5 < 10))

// Operadores ternarios
const isRaining = false
isRaining ? console.log("Está lloviendo") : console.log("No está lloviendo")