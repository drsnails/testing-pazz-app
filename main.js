'use strict'

let msg = 'Hello Paz!'

function onInit() {
    const btn = document.querySelector('button')
    let count = 0
    setInterval(() => {
        btn.innerText = 'Add Z' + '.'.repeat(count) + '?'
        count = (count + 1) % 6
    }, 300)

}

function addZ() {
    document.querySelector('h1').innerText = '!סתם'
    document.querySelector('img').classList.toggle('hide')
}