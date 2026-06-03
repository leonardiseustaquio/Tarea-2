const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll(".btn");
const historialBtn = document.getElementById("Histo");

let historial = JSON.parse(localStorage.getItem("historial")) || [];

function guardarHistorial() {
    localStorage.setItem("historial", JSON.stringify(historial));
}

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const botonApretado = boton.textContent;

        if (boton.id === "Histo") return; 

        if (boton.id === "c") {
            pantalla.textContent = "0";
            return;
        }

        if (boton.id === "borrar") {
            if (pantalla.textContent.length === 1 || pantalla.textContent === "ERROR!") {
                pantalla.textContent = "0";
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }

        if (boton.id === "igual") {
            try {
                const resultado = eval(pantalla.textContent);
                historial.push(`${pantalla.textContent} = ${resultado}`);
                guardarHistorial(); 
                pantalla.textContent = resultado;
            } catch {
                pantalla.textContent = "ERROR!";
            }
            return;
        }

        if (pantalla.textContent === "0" || pantalla.textContent === "ERROR!") {
            pantalla.textContent = botonApretado;
        } else {
            pantalla.textContent += botonApretado;
        }
    });
});

historialBtn.addEventListener("click", () => {
    if (historial.length === 0) {
        alert("No hay historial aún.");
    } else {
        const confirmacion = confirm("Historial de cálculos:" + historial.join("\n") + "\n¿Deseas borrar el historial?");
        if (confirmacion) {
            historial = [];
            localStorage.removeItem("historial");
            alert("Historial eliminado.");
        }
    }
});