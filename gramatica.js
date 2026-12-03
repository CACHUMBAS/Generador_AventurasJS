const gramatica = {
    inicio: ["<sujeto> <adjetivo> <accion> <lugar>."],
    sujeto: [
        "La luna",
        "El viento",
        "Una sombra",
        "Un suspiro"
    ],
    adjetivo: [
        "errante",
        "silente",
        "transparente",
        "frágil",
        "celeste"
    ],
    accion: [
        "acaricia",
        "despierta",
        "cruza",
        "recuerda"
    ],
    lugar: ["<espacio> <detalle>"],
    espacio: [
        "el silencio",
        "la orilla",
        "el horizonte",
        "la memoria"
    ],
    detalle: [
        "de la noche",
        "bajo la lluvia",
        "entre las ramas",
        "del alba"
    ]
};

function generarTexto() {
    const aventura = new Aventura("es");
    aventura.fijarGramatica(gramatica);
    aventura.probarGramatica(gramatica);

    const texto = aventura.expandirGramatica("inicio");
    console.log(texto);

    const salida = document.getElementById("resultado");
    if (salida) {
        salida.textContent = texto;
    }
}

const boton = document.getElementById("btn-generar");
if (boton) {
    boton.addEventListener("click", generarTexto);
}

// Genera una primera frase al cargar la página
generarTexto();
