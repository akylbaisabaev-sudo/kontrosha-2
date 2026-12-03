const loadButton = document.querySelector('#loadBtn')
const searchInput = document.querySelector('#searchInput')
const list = document.querySelector('#list')
const message = document.querySelector('#message')

let allProducts = []

const renderProducts = (products) => {
    list.innerHTML = ''
    products.forEach(({title, price, rating}) => {
        const card = document.createElement('div')
        card.className = 'card'

        const name = document.createElement('h3')
        name.textContent = title

        const priceText = document.createElement('p')
        priceText.textContent = `Цена: $${price}`

        const ratingText = document.createElement('p')
        ratingText.textContent = `Рейтинг: ${rating.rate} (${rating.count})`

        card.append(name, priceText, ratingText)
        list.append(card)
    })
}

const filterProducts = () => {
    const query = searchInput.value.trim().toLowerCase()
    const filtered = allProducts.filter((product) => product.title.toLowerCase().includes(query))
    renderProducts(filtered)
    message.textContent = allProducts.length && !filtered.length ? 'Ничего не найдено' : ''
}

const loadProducts = async () => {
    loadButton.disabled = true
    message.textContent = 'Загрузка...'
    try {
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) {
            throw new Error(`Статус ответа: ${response.status}`)
        }
        allProducts = await response.json()
        filterProducts()
    } catch (error) {
        list.innerHTML = ''
        message.textContent = 'Не удалось загрузить товары, попробуйте позже'
    } finally {
        loadButton.disabled = false
    }
}

loadButton.onclick = loadProducts
searchInput.oninput = filterProducts
