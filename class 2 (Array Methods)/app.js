
// mappppp
// let students = [
//     { name: "Khadija", marks: 100 },
//     { name: "Salma", marks: 90 }
// ]

// var mapLopp = students.map(student => student.marks)
// var mapLopp = students.map(student => student.name)
// console.log(mapLopp)

// let prices = [100, 200, 300]
// let result = prices.map(price => price + 50)
// console.log(result)

// let students = [
//     { name: "Ali", marks: 50 },
//     { name: "Sara", marks: 80 },
//     { name: "Ahmed", marks: 90 }
// ]

// let result = students.map(student => student.name)

// console.log(result)

// let students = [
//     { name: "Ali", marks: 50 },
//     { name: "Sara", marks: 80 }
// ]
// let result = students.map(student => {
//     return student.marks + 10
// })
// console.log(result)

// let numbers = [10, 20, 30, 40]
// let result = numbers.map(num => {
//     if (num > 20) {
//         return num
//     }

// })
// console.log(result)
// let numbers = [10, 20, 30, 40]
// let result = numbers.map(num => {
//     if (num < 20) {
//         return num
//     }

// })
// console.log(result)

// FOR EACHHHHHHH

// let fruit = ["apple", "mango", "banana"]
// let forEachLoop = fruit.forEach(fruits => {
//     console.log("I have " + fruits
//     )
// })

// let prices = [500, 1100, 700, 2400]
// prices.forEach(disc => {
//     console.log(`Real Price:${disc} & After Discount ${disc - 100}`)
// })

// var numbers = [80, 90, 75, 100]
// var total = 0
// numbers.forEach(num => {
//     total = num + total
//     // console.log(`Total Number : ${total}`)
// })
// console.log(`Total Number : ${total}`)


// let students = [
//     { name: "Bilal", course: "Web Dev" },
//     { name: "Ayesha", course: "Graphic Design" },
//     { name: "Usman", course: "Python" }
// ];
// let index = 0
// students.forEach((student,index) =>{
//     console.log(`Roll Number : ${index+1} ${student.name} - ${student.course}`)
// })


// filter
// let prices = [100, 200, 300, 200, 400, 400, 500]
// let sale =  prices.filter((price) => price <= 300)
// console.log(sale)

// const cities = ["karachi", "lahore", "multan", "muzafferabad"];
// const city = cities.filter((cit) => cit.startsWith("mul"))
// console.log(city)

// const items = [
//   {name: "table", finish: "wood", stock: true},
//   {name: "sofa", finish: "plastic", stock: false},
//   {name: "bed", finish: "fiber", stock: true},
// ];

// const save = items.filter((item) => item.name == "table") 
// console.log(save)

// BOOLEAN
// const students = ["Ali", "", "Sara", 0, null, "Zain", undefined];
// const truthy = students.filter(Boolean)
// const falsy = students.filter(student => !Boolean(student))
// console.log(truthy)
// console.log(falsy)



// const products = [
//     { name: "Pen", price: 100 },
//     { name: "Bag", price: 1200 },
//     { name: "Book", price: 600 },
//     { name: "Pencil", price: 50 }
// ];

// const above = products.filter((product) => product.price > 500)
// console.log(above)

// SOMEEEEEEEEEEEEEEE

// let marks=[70,20,65,85,95,78]
// let topper = marks.some(mark => mark >90)
// console.log(topper)

// EVERYYYYYYYYYYYYYYYYYYY
// let marks = [20, 70, 65, 85, 95, 78]
// let passed = marks.every(mark => mark >= 33)
// console.log(passed)


// FINNNDDDDD

// let number = [10, 20, 30, 44, 55, 66]
// let checkNumber = number.find(num => num < 44)
// console.log(checkNumber)

// let namef = ["khadija","salma","obaid"]
// let checkName = namef.find(name => name.startsWith("k"))
// console.log(checkName)

// FLATTTT

// let number = [1, 2, 3, 4, [5, 6], 7, 8];
// let openArray =number.flat()
// console.log(openArray)
// let letters = ["kiwi", ["blueberry"], ["mango"]];
// let open = letters.flat()
// console.log(open)
// let deep = [1, [2, [3, 4]]];
// console.log(deep.flat());
// console.log(deep.flat(Infinity));   