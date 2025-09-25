const letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B',
    'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

document.getElementById("dniForm").addEventListener("submit", function(event) {
event.preventDefault(); 
const numero = parseInt(document.getElementById("numero").value);
const letraUsuario = document.getElementById("letra").value.toUpperCase();
const resultado = document.getElementById("resultado");

if (numero < 0 || numero > 99999999) {
resultado.textContent = "❌ El número proporcionado no es válido.";
resultado.style.color = "red";
return;
}

const letraCorrecta = letras[numero % 23];

if (letraUsuario === letraCorrecta) {
resultado.textContent = `✅ DNI válido. La letra ${letraUsuario} es correcta.`;
resultado.style.color = "green";
} else {
resultado.textContent = `❌ Letra incorrecta. Debería ser "${letraCorrecta}".`;
resultado.style.color = "red";
}
});
