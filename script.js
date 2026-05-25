// IMAGENES

let habitaciones = [

    "images/habitacion1.jpg",
    "images/habitacion2.jpg",
    "images/habitacion3.jpg",
    "images/habitacion4.jpg",
    "images/habitacion5.jpg",
    "images/habitacion6.jpg"
];


let piscinas = [

    "images/piscina1.jpg",
    "images/piscina2.jpg",
    "images/piscina3.jpg",
    "images/piscina4.jpg",
    "images/piscina5.jpg",
    "images/piscina6.jpg"
];


let comidas = [

    "images/comida1.jpg",
    "images/comida2.jpg",
    "images/comida3.jpg",
    "images/comida4.jpg",
    "images/comida5.jpg",
    "images/comida6.jpg"
];


// GALERIA

function mostrarGaleria(lista){

    let galeria =
    document.getElementById("galeria");

    galeria.innerHTML = "";


    for(let i = 0;
    i < lista.length;
    i++){

        galeria.innerHTML +=

        `

        <img src="${lista[i]}"
        class="foto">

        `;
    }
}


// RESERVA

function reservar(){


    let nombre =
    document.getElementById("nombre").value;

    let correo =
    document.getElementById("correo").value;

    let telefono =
    document.getElementById("telefono").value;

    let entrada =
    document.getElementById("entrada").value;

    let salida =
    document.getElementById("salida").value;

    let habitacion =
    document.getElementById("habitacion").value;

    let personas =
    document.getElementById("personas").value;

    let mensaje =
    document.getElementById("mensaje");


    // VALIDACION

    if(nombre == ""){

        mensaje.innerHTML =
        "El nombre completo es obligatorio.";

        return;
    }


    if(correo == ""){

        mensaje.innerHTML =
        "El correo electrónico es obligatorio.";

        return;
    }


    if(telefono == ""){

        mensaje.innerHTML =
        "El teléfono es obligatorio.";

        return;
    }


    if(entrada == ""){

        mensaje.innerHTML =
        "La fecha de entrada es obligatoria.";

        return;
    }


    if(salida == ""){

        mensaje.innerHTML =
        "La fecha de salida es obligatoria.";

        return;
    }


    if(habitacion == ""){

        mensaje.innerHTML =
        "Debes seleccionar una habitación.";

        return;
    }


    if(personas == ""){

        mensaje.innerHTML =
        "La cantidad de personas es obligatoria.";

        return;
    }


    // CODIGO

    let codigo =

    "AWK-" +

    Math.floor(Math.random() * 999999);


    // MENSAJE FINAL

    mensaje.innerHTML =

    "Muchas gracias por tu reserva.<br><br>" +

    "Tu código de identificación es:<br><br>" +

    codigo;
}

function mostrarFormulario(){

    let formulario =
    document.getElementById("formulario");

    formulario.style.display = "block";
}