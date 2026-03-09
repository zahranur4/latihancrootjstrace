import {tapClick} from 'https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.1/trace.js';

const statusText = document.getElementById('status');

document.addEventListener('click', (event) => {
    tapClick(event);
    statusText.innerText = `Terdeteksi Klik di: X=${event.clientX}, Y=${event.clientY}`});

document.addEventListener('touchstart', (event)=> {
    tapClick(event);
    statusText.innerText = `Terdeteksi Sentuhan (Touch)!`});
