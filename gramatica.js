const gramatica = {
    inicio: ["<sujeto> <adjetivo> <accion> <lugar>."],
    sujeto: [
        "Un terminal silencioso",
        "Una lámpara de escritorio",
        "Un servidor antiguo",
        "Una taza de café fría"
    ],
    adjetivo: [
        "brillante",
        "gris",
        "inmóvil",
        "frágil",
        "intermitente"
    ],
    accion: [
        "observa",
        "responde a",
        "ilumina",
        "interrumpe"
    ],
    lugar: ["<espacio> <detalle>"],
    espacio: [
        "la madrugada",
        "el cableado",
        "la ventana",
        "el último rincón"
    ],
    detalle: [
        "en el aula",
        "de la mesa",
        "del taller",
        "entre bloques de código"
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
