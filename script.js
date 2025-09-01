// 7.2 Методы массивов
// forEach
    // Уровень 1

const names = ['Alice', 'Bob', 'Charlie',]

names.forEach((name) => {
    console.log(name)
})

    // Уровень 2

names.forEach((name, index) => {
    console.log(index + 1, name)
})

    // Уровень 3

const orders = [
    {id: 101, product: 'Laptop'},
    {id: 102, product: 'Phone'},
    {id: 103, product: 'Tablet'}
]


orders.forEach((order) => {
    console.log(`Заказ #${order.id}: ${order.product}`)
})

// map
    // Уровень 1

const nums = [1, 2, 3]

nums.map((num) => {
    console.log(num * 2)
})

    // Уровень 2 // Вот тут жипитиха помогла, сам изначально совсем не вкурил, что делать

const names2 = ['Alice', 'Bob']

const namesRed = names2.map((nam) => {
   return {name: nam, length: nam.length}
})

console.log(namesRed)

    // Уровень 3

const users = [
    {name: 'Alice', age: 20},
    {name: 'Bob', age: 17}
]

const usersRed = users.map((n) => {
    return `${n.name} (${n.age} лет)`
})

console.log(usersRed)

// filter
    // Уровень 1

const users3 = [
    {name: 'Alece', age: 20},
    {name: 'Bob', age: 17},
    {name: 'Charlie', age: 25}
]

const users3Red = users3.filter((user) => {
    return user.age >= 18
})

console.log(users3Red)

    // Уровень 2

const orders2 = [
    {id: 1, status: 'delivered'},
    {id: 2, status: 'pending'},
    {id: 3, status: 'delivered'},
]

const orders2Res = orders2.filter((order) => {
    return order.status === 'delivered'
})

console.log(orders2Res)