const btnVerificar = document.getElementById('verificar');
const resultadoDiv = document.getElementById('resultado');

btnVerificar.addEventListener('click', function () {
    let puntuacion = 0;
    const maxPuntos = 6;


    const seleccion1 = document.querySelector('input[name="resp_1"]:checked');
    if (seleccion1 && seleccion1.value === 'd') {
        puntuacion += 1;
    }

    const seleccion2 = document.querySelector('input[name="resp_2"]:checked');
    // Respuesta correcta: b (potencial de adicción y descuido)
    if (seleccion2 && seleccion2.value === 'b') {
        puntuacion += 1;
    }

    const seleccion3 = document.querySelector('input[name="resp_3"]:checked');
    // Respuesta correcta: b (limita la interacción y puede generar aislamiento)
    if (seleccion3 && seleccion3.value === 'b') {
        puntuacion += 1;
    }

    const seleccion4 = document.querySelector('input[name="resp_4"]:checked');
    // Respuesta correcta: b (fatiga visual, dolores de cabeza y mareos)
    if (seleccion4 && seleccion4.value === 'a') {
        puntuacion += 1;
    }

    const seleccion5 = document.querySelector('input[name="resp_5"]:checked');
    // Respuesta correcta: b (desatender responsabilidades y aislamiento social)
    if (seleccion5 && seleccion5.value === 'b') {
        puntuacion += 1;
    }

    const seleccion6 = document.querySelector('input[name="resp_6"]:checked');
    // Respuesta correcta: b (coste elevado del equipo y fatiga visual)
    if (seleccion6 && seleccion6.value === 'c') {
        puntuacion += 1;
    }


    resultadoDiv.textContent = `Tu puntuación es ${puntuacion} de ${maxPuntos}`;
});