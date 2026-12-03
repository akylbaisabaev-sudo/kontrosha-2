const counter = document.querySelector('#counter')

let value = 0

const interval = setInterval(() => {
    value++
    counter.textContent = value
    if (value === 100) {
        clearInterval(interval)
    }
}, 1)
