'use strict'

let msg = 'Hello Paz!'


function addZ() {
    msg = msg.slice(0, -1)
    msg += 'z!'
    document.querySelector('h1').innerText = msg
}