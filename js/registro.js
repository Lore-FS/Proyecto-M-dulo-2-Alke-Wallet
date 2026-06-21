//mensaje de redireccion
const mensajeRedirigirLogin = document.querySelector("#mensaje_redirigir_login");
const mensajeRedirigirHome = document.querySelector("#mensaje_redirigir_home");

const modalTerminosElemento = document.querySelector("#modal-confirmar-registro");
const modalErrorElemento = document.querySelector("#modal-error-registro");
const modalErrorRegistroIncompletoElemento = document.querySelector("#modal-error-registro-incompleto");


const modalTerminos = new bootstrap.Modal(modalTerminosElemento);
const modalError = new bootstrap.Modal(modalErrorElemento);
const modalErrorRegistroIncompleto = new bootstrap.Modal(modalErrorRegistroIncompletoElemento);

// formulario agregar nuevo usuario registro
const formularioRegistro = document.querySelector("#formulario_registro");
const btnAcepto = document.querySelector("#btn_acepto_terminos");
const btnNoAcepto = document.querySelector("#btn_no_acepto_terminos");

formularioRegistro.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.querySelector("#nombre_completo").value;
    const rut = document.querySelector("#rut").value;
    const fechaNac = document.querySelector("#fecha").value;
    const celular = document.querySelector("#celular").value;
    const email = document.querySelector("#correo").value;
    const situacionLaboral = document.querySelector("#situacion").value;
    const password = document.querySelector("#contrasena").value;

    if (nombre!=="" && rut!=="" && fechaNac!=="" && celular!=="" && email!=="" && situacionLaboral!=="" && password!=="") {
        modalTerminos.show();

    } else {
        modalErrorRegistroIncompleto.show();
    };

});

btnAcepto.addEventListener("click", function () {
    // obtner datos ingresados nuevo usuario 
    const nombre = document.querySelector("#nombre_completo").value;
    const rut = document.querySelector("#rut").value;
    const fechaNac = document.querySelector("#fecha").value;
    const celular = document.querySelector("#celular").value;
    const email = document.querySelector("#correo").value;
    const situacionLaboral = document.querySelector("#situacion").value;
    const password = document.querySelector("#contrasena").value;

    const nuevoRegistro = `${nombre} | ${rut} | ${fechaNac} |  ${celular} | ${email} | ${situacionLaboral} | ${password}`;

    // Guardar nuevo registro usuario en localStorage
    let registros = localStorage.getItem("registros") || "";
    registros += nuevoRegistro + "\n"; //guarda cada nuevo registro con un salto de linea
    localStorage.setItem("registros", registros);

    //muestra mensaje de exito
    mensajeRedirigirLogin.textContent = "Redirigiendo a Inicio de Sesión de Alke Wallet...";
    mensajeRedirigirLogin.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al home de laaplicacion
    setTimeout(() => {
        mensajeRedirigirLogin.style.display = "none";
        window.location.href = "login.html";
    }, 3000);

});

btnNoAcepto.addEventListener("click", function () {
    modalError.show();
});

// modalErrorElemento.addEventListener("hidden.bs.modal", function () {
//     formularioRegistro.reset();
// });

const linkLogin = document.querySelector("#link_login");
const linkHome = document.querySelector("#link_home");

//accion del link home de la navbar
linkHome.addEventListener("click", function (event) {
    event.preventDefault();

    //muestra mensaje de exito
    mensajeRedirigirHome.textContent = "Redirigiendo al Home de Alke Wallet...";
    mensajeRedirigirHome.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a pagina de movimientos de la aplicacion
    setTimeout(() => {
        mensajeRedirigirHome.style.display = "none";
        window.location.href = "index.html";
    }, 3000);

}
);

//accion del link login de la navbar
linkLogin.addEventListener("click", function (event) {
    event.preventDefault();

    //muestra mensaje de exito
    mensajeRedirigirLogin.textContent = "Redirigiendo a Inicio de Sesión en Alke Wallet...";
    mensajeRedirigirLogin.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al home de laaplicacion
    setTimeout(() => {
        mensajeRedirigirLogin.style.display = "none";
        window.location.href = "login.html";
    }, 3000);

}
);

