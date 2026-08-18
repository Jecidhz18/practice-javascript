// if, else if, else

// if (si)
let age = 10
if(age == 28){
    //bloque
    console.log("La edad es 28")
}

// else (si no)

if(age == 28){
    //bloque
    console.log("La edad es 28")
} else {
    console.log("La edad no es 28")
}

// else if (si no, si)

if(age == 28){
    //bloque
    console.log("La edad es 28")
} else if(age < 19){
    console.log("Es menor de edad")
}
 else {
    console.log("La edad no es 28")
}

// Operador ternario
const message = age = 28 ? "La edad es 28" : "La edad no es 28"
console.log(message)

// switch ()
let day = 5
let dayName

switch (day){
    case 0:
        dayName = "lunes"
        break
    case 1:
        dayName = "martes"
        break
    case 2: 
        dayName = "miercoles"
        break
    case 3:
        dayName = "jueves"
        break
    case 4: 
        dayName = "viernes"
        break
    case 5: 
        dayName = "sabado"
        break
    case 6:
        dayName = "domingo"
        break
    default:
      dayName = "Numero de dias incorrecto"  
}
console.log(dayName)

