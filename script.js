

//Apartado del boton de menu junto con sus desplegables


function toggleMenu() {
    let opciones = document.getElementById("menu-opciones");
    
//Esta funcion permite que cuando el menu no esta visible aparezca y viceversa.

    if (opciones.style.display === "block") {
        opciones.style.display = "none";
    } else {
        opciones.style.display = "block";
    }
}



// Apartado de la galeria, con la funcion de cambiar el tamaño de las imagenes

//Esta funcion cambia el src de la imgen grande por la de la imgen pequeña que pinchemos.

function cambiarImagen(src) {
    document.getElementById("imagen-grande").src = src;
}



// Apartado de la calculadora donde se va a calcular el precio teniendo en cuenta el IVA(21%)


document.getElementById("boton-calcular").addEventListener("click", function () {

    let cantidad = parseInt(document.getElementById("cantidad").value);
    let precio = parseFloat(document.getElementById("prenda").value);
//Esta funcion para el calculo si el usuario a introducido una letra o un numero incorrectos
    if (isNaN(cantidad) || cantidad <= 0) {
        document.getElementById("resultado").innerHTML = " Escribe una cantidad válida.";
        return;
    }
//calcular el precio junto IVA

    let total = cantidad * precio * 1.21;
//Esta redondea a dos decimales

    document.getElementById("resultado").innerHTML = "Total: " + total.toFixed(2) + " €";
});



// Apartado del registro




   document.getElementById("formulario").addEventListener("submit", function (event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    
//Esta funcion es para que si falta el nombre o el email te salga un aviso

    if (nombre === "") {
        document.getElementById("mensaje-enviado").innerHTML = " Escribe tu nombre.";
        return;
    }

    if (email === "") {
        document.getElementById("mensaje-enviado").innerHTML = " Escribe tu email.";
        return;
    }

    document.getElementById("mensaje-enviado").innerHTML = " ¡Registro enviado correctamente!";
});
