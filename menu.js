const menuButton = document.querySelector('#menuBtn')
const menu = document.querySelector('#menu')
const menuItems = document.querySelectorAll('#menu li')

menuButton.onclick = () => {
    menu.classList.toggle('menu_open')
}

menu.onclick = (event) => {
    if (event.target.tagName === 'LI') {
        menuItems.forEach((item) => {
            item.classList.remove('active')
        })
        event.target.classList.add('active')
    }
}
