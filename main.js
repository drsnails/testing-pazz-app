'use strict'

let msg = 'Hello Paz!'

function onInit() {
    const btn = document.querySelector('button')
    let count = 0
    setInterval(() => {
        btn.innerText = 'Click Me' + '.'.repeat(count) + '?'
        count = (count + 1) % 6
    }, 300)

}

let toggleBool = false
function addZ() {
    document.querySelector('h1').innerText = toggleBool ? 'הורדתי את התמונה' : '!סתם'
    document.querySelectorAll('.img,h2').forEach(img => img.classList.toggle('hide'))
    toggleBool=!toggleBool
}