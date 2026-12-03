const productsBlock = document.querySelector('#products')
const message = document.querySelector('#message')

const renderProducts = (products) => {
    productsBlock.innerHTML = ''
    products.forEach(({name, price}) => {
        const card = document.createElement('div')
        card.className = 'card'

        const title = document.createElement('h3')
        title.textContent = name

        const priceText = document.createElement('p')
        priceText.textContent = `${price} сом`

        card.append(title, priceText)
        productsBlock.append(card)
    })
}

const getProducts = async () => {
    try {
        const response = await fetch('products.json')
        if (!response.ok) {
            throw new Error(`Статус ответа: ${response.status}`)
        }
        const products = await response.json()
        const available = products.filter((product) => product.inStock)
        renderProducts(available)
    } catch (error) {
        message.textContent = 'Не удалось загрузить товары'
    }
}

getProducts()
