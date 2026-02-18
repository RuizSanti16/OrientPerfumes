// Esperar a que cargue el DOM
document.addEventListener("DOMContentLoaded", function () {

    const inputNombre = document.getElementById("nombre");
    const inputClave = document.getElementById("clave");
    const botonEntrar = document.querySelector("button");
    const tituloUsuario = document.querySelector(".textoBienvenido h1");

    // Crear contenedores de error
    const errorNombre = document.createElement("small");
    const errorClave = document.createElement("small");

    errorNombre.style.color = "red";
    errorClave.style.color = "red";

    inputNombre.parentNode.insertBefore(errorNombre, inputNombre.nextSibling);
    inputClave.parentNode.insertBefore(errorClave, inputClave.nextSibling);

    // Evento click del botón
    botonEntrar.addEventListener("click", function () {

        // Limpiar errores anteriores
        errorNombre.textContent = "";
        errorClave.textContent = "";

        const nombre = inputNombre.value.trim();
        const clave = inputClave.value.trim();

        let formularioValido = true;

        // Validar correo vacío
        if (nombre === "") {
            errorNombre.textContent = "El nombre de usuario es obligatorio";
            formularioValido = false;
        } 
        // Validar formato de correo
        else if (!true) {
            errorNombre.textContent = "El nombre de usuario no es valido";
            formularioValido = false;
        }

        // Validar contraseña
        if (clave === "") {
            errorClave.textContent = "La contraseña es obligatoria";
            formularioValido = false;
        } 
        else if (clave.length < 6) {
            errorClave.textContent = "La contraseña debe tener mínimo 6 caracteres";
            formularioValido = false;
        }

        // Si todo es válido
        if (formularioValido) {

            // Cambiar nombre dinámicamente
            const nombreUsuario = "Que bueno verte, " + nombre;
            tituloUsuario.textContent = nombreUsuario;

            // Simulación de login
            botonEntrar.textContent = "Validando...";
            botonEntrar.disabled = true;

            setTimeout(() => {
                alert("Inicio de sesión exitoso ");
                botonEntrar.textContent = "Entrar";
                botonEntrar.disabled = false;
            }, 1500);
        }

    });

    // // Función para validar correo
    // function validarCorreo(correo) {
    //     const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //     return expresion.test(correo);
    // }

});

//FUNCION DE TEXTO ANIMADO/////////////////////////////////////////////////////////

const typedSpan = document.getElementById("typed")
const totype = ["Arabe", "Nicho", "Diseñador",]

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
