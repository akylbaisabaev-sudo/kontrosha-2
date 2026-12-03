const extractNumbers = (str) => {
    const matches = str.match(/\d+/g)
    return matches ? matches.map(Number) : []
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const fibonacci = async (a = 0, b = 1) => {
    if (a > 144) return
    console.log(a)
    await wait(1000)
    return fibonacci(b, a + b)
}

const getTitles = async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) {
            throw new Error(`Статус ответа: ${response.status}`)
        }
        const products = await response.json()
        products.forEach((product) => {
            console.log(product.title)
        })
    } catch (error) {
        console.warn('Произошла ошибка:', error.message)
    }
}

const runTasks = async () => {
    console.log('--- Задача 1 ---')
    console.log(extractNumbers('a1fg5hj6'))
    console.log(extractNumbers('abc'))
    console.log(extractNumbers('x12y345z'))

    console.log('--- Задача 2 ---')
    await fibonacci()

    console.log('--- Задача 3 ---')
    await getTitles()
}

runTasks()
