// Array Destructuring + Rest Operator

let students = ["Ayesha", "Zainab", "Bilal", "Hamza", "Noor"];
let [topper1, topper2, ...avaiableStudents] = students
console.log(topper1, topper2, avaiableStudents)

// Object Destructuring
let classInfo = {
    teacherName: "Miss Umra",
    subject: "JavaScript",
    timing: "8 PM"
};
let { teacherName, subject } = classInfo
console.log(teacherName, subject, " parhati hein")

// Spread Operator (...) se Merge aur Copy

let basket1 = ["Apple", "Banana"];
let basket2 = ["Orange", "Grapes"];

let allFruits = [...basket1, ...basket2]
let allFruitsAdd = [...allFruits, "Mango"]
console.log(allFruitsAdd)

//  Function mein Rest Parameter (...marks)

function calculateTotal(students, ...marks) {
    let total = 0
    for (let m of marks) {
        total = total + m
    }
    console.log(students, " k total marks ", total)

}

calculateTotal("Ali", 85, 90, 75)