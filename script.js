 // ==========================
// ELEMENTOS
// ==========================

const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

const inicio = document.getElementById("inicio");
const resultado = document.getElementById("resultado");

let intentosNo = 0;

// ==========================
// BOTÓN NO (ya no se mueve, cuenta intentos)
// ==========================

btnNo.addEventListener("click", function (e) {

    e.preventDefault();

    intentosNo++;

    // Mientras no llegue a 3 intentos, solo vibra un poco
    if (intentosNo < 3) {

        btnNo.style.animation = "vibrar .35s";

        setTimeout(() => {

            btnNo.style.animation = "";

        }, 350);

        return;
    }

    // Al 3er intento: explota
    explotarBoton(btnNo);
});

// ==========================
// EXPLOSIÓN DEL BOTÓN NO
// ==========================

function explotarBoton(boton) {

    const rect = boton.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // El botón desaparece de golpe
    boton.style.transition = "opacity .1s, transform .1s";
    boton.style.opacity = "0";
    boton.style.transform = "scale(0.6)";
    boton.style.pointerEvents = "none";

    // Piezas de la explosión
    for (let i = 0; i < 35; i++) {

        const pieza = document.createElement("div");

        pieza.style.position = "fixed";
        pieza.style.left = cx + "px";
        pieza.style.top = cy + "px";

        pieza.style.width = Math.random() * 8 + 6 + "px";
        pieza.style.height = pieza.style.width;

        pieza.style.borderRadius = "50%";

        pieza.style.background =
            ["#374151", "#4b5563", "#9ca3af", "#f87171"][Math.floor(Math.random() * 4)];

        pieza.style.pointerEvents = "none";
        pieza.style.zIndex = "999";

        document.body.appendChild(pieza);

        const angulo = Math.random() * Math.PI * 2;
        const distancia = 120 + Math.random() * 180;

        const dx = Math.cos(angulo) * distancia;
        const dy = Math.sin(angulo) * distancia;

        pieza.animate([
            { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 700 + Math.random() * 400,
            easing: "cubic-bezier(.2,.7,.3,1)"
        });

        setTimeout(() => pieza.remove(), 1200);
    }

    // Un pequeño destello en el punto de la explosión
    const destello = document.createElement("div");
    destello.style.position = "fixed";
    destello.style.left = cx - 40 + "px";
    destello.style.top = cy - 40 + "px";
    destello.style.width = "80px";
    destello.style.height = "80px";
    destello.style.borderRadius = "50%";
    destello.style.background = "rgba(255,255,255,0.6)";
    destello.style.filter = "blur(10px)";
    destello.style.pointerEvents = "none";
    destello.style.zIndex = "998";
    document.body.appendChild(destello);

    destello.animate([
        { transform: "scale(0.3)", opacity: 1 },
        { transform: "scale(2)", opacity: 0 }
    ], { duration: 450, easing: "ease-out" });

    setTimeout(() => destello.remove(), 500);

    setTimeout(() => {

        boton.style.display = "none";

    }, 250);
}

// ==========================
// BOTÓN SÍ
// ==========================

btnSi.addEventListener("click", function () {

    inicio.style.animation = "desaparecer .5s forwards";

    setTimeout(() => {

        inicio.style.display = "none";

        resultado.classList.remove("oculto");

        resultado.style.animation = "aparecer .7s";

        crearConfeti();

    }, 500);
});

// ==========================
// CONFETI
// ==========================

function crearConfeti() {

    for (let i = 0; i < 80; i++) {

        const pieza = document.createElement("div");

        pieza.style.position = "fixed";
        pieza.style.width = "8px";
        pieza.style.height = "8px";

        pieza.style.background =
            ["#2563eb", "#9333ea", "#ffffff", "#38bdf8"][Math.floor(Math.random() * 4)];

        pieza.style.left = Math.random() * window.innerWidth + "px";
        pieza.style.top = "-20px";

        pieza.style.borderRadius = "50%";

        pieza.style.opacity = "0.9";

        pieza.style.pointerEvents = "none";

        pieza.style.transition =
            "transform 3s linear, top 3s linear, opacity 3s";

        document.body.appendChild(pieza);

        setTimeout(() => {

            pieza.style.top = window.innerHeight + "px";

            pieza.style.transform =
                `translateX(${Math.random() * 300 - 150}px) rotate(${Math.random() * 720}deg)`;

            pieza.style.opacity = "0";

        }, 50);

        setTimeout(() => {

            pieza.remove();

        }, 3200);
    }
}

// ==========================
// ANIMACIÓN DESAPARECER Y VIBRAR
// ==========================

const style = document.createElement("style");

style.innerHTML = `
@keyframes desaparecer{
    from{
        opacity:1;
        transform:scale(1);
    }
    to{
        opacity:0;
        transform:scale(.9);
    }
}

@keyframes vibrar{
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
}
`;

document.head.appendChild(style);

// ==========================
// BOTÓN FINAL
// ==========================

const continuar = document.getElementById("continuar");

continuar.addEventListener("click", function () {

    alert("Mas de lo que ya eres ❤️");
});