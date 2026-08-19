// 1. Escribe un comentario en una línea
// Hola este es un comentario en una linea

// 2. Escribe un comentario en varias líneas
/* Hola
este es 
un super 
comentario 
en varias
lines
Adios!*/

// 3. Declara variables con valores asociados a todos los datos de tipo primitivos
let productName = "Laptop"
let price = 1100.50
let isAvailable = true
let undefinedValue
let nullValue = null
let mySymbol = Symbol("mySymbol")
let myBigInt = BigInt("1234567890123456789012345678901234567890")

// 4. Imprime por consola el valor de todas las variables
console.log("Valor de productName:", productName)
console.log("Valor de price:", price)
console.log("Valor de isAvailable:", isAvailable)
console.log("Valor de undefinedValue:", undefinedValue)
console.log("Valor de nullValue:", nullValue)
console.log("Valor de mySymbol:", mySymbol)
console.log("Valor de myBigInt:", myBigInt)

// 5. Imprime por consola el tipo de todas las variables
console.log("Tipo de dato de productName:", typeof productName)
console.log("Tipo de dato de price:", typeof price)
console.log("Tipo de dato de isAvailable:", typeof isAvailable)
console.log("Tipo de dato de undefinedValue:", typeof undefinedValue)
console.log("Tipo de dato de nullValue:", typeof nullValue)
console.log("Tipo de dato de mySymbol:", typeof mySymbol)
console.log("Tipo de dato de myBigInt:", typeof myBigInt)

// 6. A continuación, modifica los valores de las variables por otros del mismo tipo
productName = "Smartphone"
price = 800.75
isAvailable = false
undefinedValue = undefined
nullValue = null
mySymbol = Symbol("newSymbol")
myBigInt = 9876543210987654321098765432109876543210n

// 7. A continuación, modifica los valores de las variables por otros de distinto tipo
productName = 12345
price = "One thousand"
isAvailable = null
undefinedValue = "Now I have a value"
nullValue = true
mySymbol = "Not a symbol anymore"
myBigInt = 1234567890

// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos
const constProductName = "Laptop"
const constPrice = 1100.50
const constIsAvailable = true
const constUndefinedValue = undefined
const constNullValue = null
const constMySymbol = Symbol("constMySymbol")
const constMyBigInt = BigInt("1234567890123456789012345678901234567890")

// 9. A continuación, modifica los valores de las constantes
//constProductName = "Smartphone" // TypeError: Assignment to constant variable.
//constPrice = 800.75 // TypeError: Assignment to constant variable.
//constIsAvailable = false // TypeError: Assignment to constant variable.
//constUndefinedValue = "Now I have a value" // TypeError: Assignment to constant variable.
//constNullValue = true // TypeError: Assignment to constant variable.
//constMySymbol = "Not a symbol anymore" // TypeError: Assignment to constant variable.
//constMyBigInt = 1234567890 // TypeError: Assignment to constant variable.

// 10. Comenta las líneas que produzcan algún tipo de error al ejecutarse