function verificar() {
  const correctas = [
    "b) Un entorno digital interactivo que ofrece una experiencia inmersiva mediante accesorios como cascos o gafas.",
    "a) Que te aísla del entorno real y favorece una experiencia en primera persona.",
    "b) Simulaciones de cirugía y formación de estudiantes.",
    "a) Superpone elementos digitales sobre objetos reales y no aísla al usuario del entorno.",
    "c) La RV solo se aplica al entretenimiento y no a la educación."
  ];

  let score = 0;
  for (let i = 1; i <= 5; i++) {
    const respuesta = document.getElementById(`q${i}`).value;
    if (respuesta === correctas[i - 1]) {
      score++;
    }
  }

  document.getElementById("resultado").innerText =
    `Obtuviste ${score} de 5 respuestas correctas.`;
}
