let box = document.getElementById('box')

let students = [
    {
        name: 'Ahmet',
        age: 15,
        id: 1
    },
    {
        name: 'Erabat',
        age: 16,
        id: 2
    },
    {
        name: 'Adilet',
        age: 18,
        id: 3
    },
    {
        name: 'Abdulaziz',
        age: 15,
        id: 4
    },
]
box.innerHTML = students.map((student) => {
    return`
    <h1>${student.name}</h1>
    <p>${student.age}</p>
    <span>${student.id}</span>`
}) 
let number = [1, 2 , 6, 10]
let bayastan = number.map((item) => {
    item*2
})
console.log(bayastan)


let num = [1, 2 , 3, 4, 7]
let erabat = num.map((era) =>
    era*era
)
console.log(bayastan)

let kvadrat = document.getElementById('kvadrat')
let numbers = [1, 2 , 3, 4, 7]
kvadrat.innerHTML = numbers.map((era) => era**2 ).join(' - ')

let boys = ['aktan', 'ahmet', 'erabat']
let boxes = document.getElementById('boys')
boxes.innerHTML = boys.map((name) => {
    return`
    <h1>${name}</h1>`
})
let admin = {
    namr:'Tilek',
    age: 16
}
admin.name = 'salman'
admin['age'] = 18
delete admin.age


let user = {}  //- создали объект
let car = new Object() // - создали объект
console.log(user)
console.log(car)

for (let i = 0 ; i <= 10; i++) {
    console.log(i)
}
for (let i = 0 ; i <= 10; i++) {
    for(let j = 0; j <= 5; j++){
        console.log('i = ', i, 'j =', j)
    }
}


let array = []
for (let i = 0 ; i <= 20; i++) {
    array.push(i)
}
console.log(array)


let text = document.getElementById('text')
text.textContent= '<h2>Hello, Erabat</h2>'
text.innerHTML= '<h2>Hello, Erabat</h2>'


let increment = document.getElementById('increment')
let count = document.getElementById('count')
let decrement = document.getElementById('decrement')


let timer = 0
function Plus() {
    timer++
    count.innerHTML = timer
}
increment.onclick = Plus


function minus() {
    if(timer > 0){
    timer--
    }
    count.innerHTML = timer
}
decrement.onclick = minus


let multiplay = document.getElementById('multiplay')
let span = document.getElementById('result')
multiplay.onclick = function () {
let era = +prompt('Введиет число')
let result = timer * era
    span.innerHTML = 'Результат: ' + result
    return result
}









