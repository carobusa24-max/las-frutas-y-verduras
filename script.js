const alimentos = [
    { n: "Manzana", t: "fruta", e: "🍎", b: "¡Te da energía para jugar!", r: "Toca una manzana real y siente su piel lisa." },
    { n: "Brócoli", t: "verdura", e: "🥦", b: "¡Son arbolitos de fuerza!", r: "Ayuda a lavar brócoli con agua fresca." },
    { n: "Plátano", t: "fruta", e: "🍌", b: "¡Ayuda a tus músculos!", r: "Pela un plátano tú solo para merendar." },
    { n: "Zanahoria", t: "verdura", e: "🥕", b: "¡Verás bien en la oscuridad!", r: "Dibuja una zanahoria muy naranja." },
    { n: "Uva", t: "fruta", e: "🍇", b: "¡Mucha agua para tu piel!", r: "Cuenta 5 uvas en un platito." },
    { n: "Tomate", t: "verdura", e: "🍅", b: "¡Escudo contra la gripe!", r: "Mira las semillitas dentro del tomate." },
    { n: "Fresa", t: "fruta", e: "🍓", b: "¡Cuida mucho tu corazón!", r: "Busca algo rojo en la cocina." },
    { n: "Lechuga", t: "verdura", e: "🥬", b: "¡Te ayuda a crecer sano!", r: "Siente lo crujiente de una hoja de lechuga." }
];

let itemActual = null;
let puntos = 0;
let musicaOn = false;

// Referencias
const audioFondo = document.getElementById('snd-fondo');
const audioPop = document.getElementById('snd-pop');
const audioExito = document.getElementById('snd-exito');
const btnMusica = document.getElementById('btn-musica');

// Función para manejar la música
btnMusica.onclick = () => {
    if(!musicaOn) {
        audioFondo.play();
        btnMusica.innerText = "⏸️ Pausar Música";
        musicaOn = true;
    } else {
        audioFondo.pause();
        btnMusica.innerText = "🎵 Activar Música";
        musicaOn = false;
    }
};

// Crear las tarjetas
function cargarJuego() {
    const grid = document.getElementById('contenedor-juego');
    alimentos.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerText = item.e;
        card.onclick = () => abrirPregunta(item);
        grid.appendChild(card);
    });
}

function abrirPregunta(item) {
    itemActual = item;
    audioPop.play();
    document.getElementById('juego-emoji').innerText = item.e;
    document.getElementById('error-txt').classList.add('hidden');
    document.getElementById('overlay').classList.remove('hidden');
    document.getElementById('modal-pregunta').classList.remove('hidden');
}

function chequear(tipoElegido) {
    if(tipoElegido === itemActual.t) {
        puntos++;
        document.getElementById('puntos').innerText = puntos;
        audioExito.play();
        mostrarExito();
    } else {
        document.getElementById('error-txt').classList.remove('hidden');
    }
}

function mostrarExito() {
    document.getElementById('modal-pregunta').classList.add('hidden');
    document.getElementById('modal-exito').classList.remove('hidden');
    document.getElementById('beneficio-txt').innerText = itemActual.b;
    document.getElementById('reto-txt').innerText = itemActual.r;
}

document.getElementById('btn-continuar').onclick = () => {
    audioPop.play();
    document.getElementById('modal-exito').classList.add('hidden');
    document.getElementById('overlay').classList.add('hidden');
};

// Iniciar
window.onload = cargarJuego;