const boxesContainer = document.getElementById('boxes')
const btn = document.getElementById('btn')

btn.addEventListener('click', () => {
    // Solo activamos la clase que gestiona el 'gap' y el 'scale' en CSS
    boxesContainer.classList.toggle('big')
})

function createBoxes() {
    // Calculamos el tamaño base según la pantalla actual (una sola vez)
    const isMobile = window.innerWidth <= 600;
    const size = isMobile ? 70 : 125; // 70px para móvil, 125px para PC

    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const box = document.createElement('div')
            box.classList.add('box')
            // Ajustamos la posición del fondo
            box.style.backgroundPosition = `${-j * size}px ${-i * size}px`
            boxesContainer.appendChild(box)
        }
    }
}

// Ya no necesitamos escuchar el resize, el CSS se encarga.
createBoxes()