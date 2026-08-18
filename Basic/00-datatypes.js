// Tipos de datos primitivos en JavaScript

// string (cadena de texto)
let name = "John Doe"
let alias = 'Jonny'
let email = `john.doe@example.com`

// number
let age = 30 // Entero
let height = 1.75 // Decimal

// boolean
let isStudent = true
let isEmployed = false

// undefined (variable declarada pero no inicializada)
let undefinedValue // undefined

// null (variable que no tiene valor asignado)
let nullValue = null

// symbol
let mySymbol = Symbol("mySymbol")

// bigint
let myBigInt = BigInt("1234567890123456789012345678901234567890")
let myBigInt2 = 1234567890123456789012345678901234567890n //(Otra forma de declarar un BigInt)

// Mostrar los tipos de datos

console.log("Tipo de dato de name:", typeof name)
console.log("Tipo de dato de alias:", typeof alias)
console.log("Tipo de dato de email:", typeof email)
console.log("Tipo de dato de age:", typeof age)
console.log("Tipo de dato de height:", typeof height)
console.log("Tipo de dato de isStudent:", typeof isStudent)
console.log("Tipo de dato de isEmployed:", typeof isEmployed)
console.log("Tipo de dato de undefinedValue:", typeof undefinedValue)
console.log("Tipo de dato de nullValue:", typeof nullValue)
console.log("Tipo de dato de mySymbol:", typeof mySymbol)
console.log("Tipo de dato de myBigInt:", typeof myBigInt)
console.log("Tipo de dato de myBigInt2:", typeof myBigInt2)