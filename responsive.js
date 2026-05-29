function detectarDispositivo() {

    const ancho = window.innerWidth;

    const mensaje = document.getElementById("mensajeResponsive");
    const cards = document.querySelectorAll(".card");

    if (ancho < 576) {

        mensaje.textContent =
            "📱 Vista móvil activada";

        cards.forEach(card => {
            card.style.fontSize = "14px";
        });

    }

    else if (ancho < 992) {

        mensaje.textContent =
            "📲 Vista tablet activada";

        cards.forEach(card => {
            card.style.fontSize = "16px";
        });

    }

    else {

        mensaje.textContent =
            "💻 Vista escritorio activada";

        cards.forEach(card => {
            card.style.fontSize = "18px";
        });

    }

}
// Reservar libros

const botones = document.querySelectorAll(".reservarBtn");

botones.forEach(boton => {

    boton.addEventListener("click", function () {

        const cedula = prompt(
            "Ingrese su número de cédula:"
        );

        if (!cedula) {
            alert("Debe ingresar una cédula.");
            return;
        }

        const card = this.closest(".card");

        const estado = card.querySelector(".estado");

        estado.textContent = "Apartado";

        estado.classList.remove("bg-success");

        estado.classList.add("bg-danger");

        alert(
            "Libro apartado correctamente.\nCédula: " +
            cedula
        );

        this.disabled = true;

        this.textContent = "Reservado";
    });

});
window.addEventListener("load", detectarDispositivo);

window.addEventListener("resize", detectarDispositivo);