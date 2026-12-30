// // new Mappppp!


// var studentmap = new Map
// studentmap.set("name", "khadija").set(101, true)

// for (var keys of studentmap.keys()) {
//     console.log(keys)
// }
// for (var values of studentmap.values()) {
//     console.log(values)
// }

// // settttttttttttttt

// const fruits = ["apple", "mango", "apple", "banana", "mango"]
// const unique = [...new Set(fruits)]
// // const unique = new Set(fruits)
// console.log(unique)

// // call

// let car = {
//     brand: "Toyota"
// }
// function showCar(model, year) {
//     console.log(this.brand, model, year)
// }
// showCar.call(car, " Corolla ", " 2024 ")

// // binddd call applyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy

// let carBind = {
//     brand: "Toyota"
// }
// function showCar(model, year) {
//     var save = this.brand + model + year
//     console.log(save)
// }

// var newFunction = showCar.bind(carBind,"Corolla","2024")
// newFunction()


// let chef1 = { name: "Chef Khadija" }
// let chef2 = { name: "Chef Salma" }

// function cook(dish, time) {
//     console.log(`${this.name} ne ${dish} banayi ${time} mein`)
// }

// cook.call(chef1, "Biryani ", "11:PM")
// cook.apply(chef2, ["Kheer", "12:PM"])


// let tailor1 = {
//     name: "Adnan"
// }
// let tailor2 = {
//     name: "Jan e Alam"
// }

// function stitch(dress, price) {
//     var save = this.name + " nei " + dress + " stitch kia" + price + " mein"
//     console.log(save)
// }

// let complete1 = stitch.bind(tailor1, "Frock", " 2000")
// complete1()

// let complete2= stitch.bind(tailor2, "Suit", "  2000")
// complete2()

// S   E   T     A   D   V   A   N   C   E
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);
const unique = setA
// console.log(unique)
console.log(unique.add(5))
// console.log(unique.delete(5))
// console.log(unique.delete(2));
console.log(unique)

// console.log(unique.has(7))
// console.log(unique.has(2))


// console.log(setA.union(setB));
// console.log(setA.intersection(setB))

// console.log(setA.difference(setB)); 
// console.log(setB.difference(setA))
// console.log(setA.symmetricDifference(setB))
// console.log(setB.symmetricDifference(setA))

let studentMark = new Map()
studentMark.set("Math", 90)
studentMark.set("English", 100)
studentMark.set("Urdu", 80)

for (let [subjects, marks] of studentMark) {
    console.log(`${subjects} mein ${marks} marks hasil krey hein.`)
}

let car = {
    "brand": "Toyota",
    "model": 2024

}
console.log(Object.entries(car))