
  // Seleccionamos el botón
  const boton = document.querySelector(".btn-crearU");

  boton.addEventListener("click", function(event) {
    event.preventDefault(); // Evita que se envíe el formulario

    // Los datos que va a ingresar el usuario
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Mostramos en consola
    console.log("Nombre:", nombre);
    console.log("Teléfono:", telefono);
    console.log("Email:", email);
    console.log("Contraseña:", password);

    // Llamamos a la función para limpiar los campos
    limpiarCampos();
  });

  // Función para borrar el texto de los inputs
  function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
  }


  //FUNCION DE TEXTO ANIMADO/////////////////////////////////////////////////////////

const typedSpan = document.getElementById("typed")
const totype = ["Noticias", "Promociones Especiales", "Descuentos Exclusivos", "Proximos lanzamientos"]

const delayTyping_char = 100;
const delayErasing_text = 50;
const delayTyping_text = 2000;

let totypeIndex = 0;
let charIndex = 0;

function typeText() {
	if (charIndex < totype[totypeIndex].length) {
		typedSpan.textContent += totype[totypeIndex].charAt(charIndex);
		charIndex++;
		setTimeout(typeText, delayTyping_char);
	}
	else {
		setTimeout(eraseText, delayTyping_text);
	}
}

function eraseText() {
	if (charIndex > 0) {
		typedSpan.textContent = totype[totypeIndex].substring(0, charIndex-1);
		charIndex = charIndex-1;
		setTimeout(eraseText, delayErasing_text);
	}
	else {
		totypeIndex++;

		if (totypeIndex >= totype.length)
			totypeIndex = 0;
			setTimeout(typeText, delayTyping_text);
	}
}

window.onload = function() {
	if (totype[totypeIndex].length) setTimeout(typeText, delayTyping_text);
}
