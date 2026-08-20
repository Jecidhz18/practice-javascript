// Objects

// Sintaxis
let person = {
    name: "Juan",
    age: 28,
    alias: "JOH"
}

// Acceso a propiedades

// Notacion punto
console.log(person.name)

// Notacion corchetes
console.log(person["age"])

// Modificar propiedades del objeto
person.name = "Juan Orlando"
console.log(person.name)

console.log(typeof(person.age))

person.age = "28"
console.log(person.age)
console.log(typeof(person.age))

// Eliminar propiedades del objeto
delete person.age
console.log(person)

// Nueva propiedad
person.email = "juan@gmail.com"
person.age = 28
console.log(person)

// Metodos (funciones)

let person2 = {
    name: "Juan",
    age: 28,
    alias: "JOH",
    walk: function(){
        console.log("La persona 2 camina!")
    }
}

person2.walk()

// Anidar objetos

let person3 = {
    name: "Juan",
    age: 28,
    alias: "JOH",
    walk: function(){
        console.log("La persona 2 camina!")
    },
    job: {
        name: "Narco",
        exp: 16,
        work: function(){
            console.log("La persona trabaja!")
        }
    }
}

console.log(person3)

console.log(person3.name)
console.log(person3.job)
console.log(person3.job.name)

person3.job.work()

// Igualda de object

let person4 = {
    name: "Juan Orlando",
    alias: "JOH",
    age: 28,
    email: "juan@gmail.com"
}

console.log(person)
console.log(person4)

console.log(person == person4)
console.log(person === person4)

console.log(person.name == person4.name)

// Iteracion

for (let key in person4){
    console.log(key + ": " + person4[key])
}

// Funciones como objetos

function Person(name, age){ //Deberia ser una clase
    this.name = name
    this.age = age
}

let person5 = new Person("Miguel", 29)
console.log(person5)
console.log(person5.name)

console.log(typeof(person5))
console.log(typeof(person4))
