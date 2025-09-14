function revisarRespuestas() {
  const respuestas = {
    respuesta1: document.getElementById("respuesta1").value.trim(),
    respuesta2: document.getElementById("respuesta2").value.trim(),
    respuesta3: document.getElementById("respuesta3").value.trim(),
    respuesta4: document.getElementById("respuesta4").value.trim(),
    respuesta5: document.getElementById("respuesta5").value.trim(),
    respuesta6: document.getElementById("respuesta6").value.trim()
  };

  const incompletas = Object.values(respuestas).filter(res => res === "");

  if (incompletas.length > 0) {
    document.getElementById("resultados").style.color = "red";
    document.getElementById("resultados").innerText = "Por favor, responde todas las preguntas antes de guardar.";
  } else {
    localStorage.setItem("respuestasFormularioIA", JSON.stringify(respuestas));
    document.getElementById("resultados").style.color = "green";
    document.getElementById("resultados").innerText = "¡Tus respuestas han sido guardadas localmente!";
  }
}