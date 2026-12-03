const buttonsParent = document.querySelector('#buttons')

buttonsParent.onclick = (event) => {
    if (event.target.tagName === 'BUTTON') {
        document.body.style.backgroundColor = event.target.textContent
    }
}
