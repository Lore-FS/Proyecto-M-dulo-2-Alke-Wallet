// Referencias de conexion al Html
const linkRegistro = document.querySelector("#link_registro");
const linkLogin = document.querySelector("#link_login");
const mensajeRedirigirRegistro = document.querySelector("#mensaje_redirigir_registro");
const mensajeRedirigirLogin = document.querySelector("#mensaje_redirigir_login");

//accion del link de la navbar
linkRegistro.addEventListener("click", function (event) {
    event.preventDefault();

    //muestra mensaje de exito
    mensajeRedirigirRegistro.textContent = "Redirigiendo a Registro de Usuario Alke Wallet...";
    mensajeRedirigirRegistro.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al registro
    setTimeout(() => {
        mensajeRedirigirRegistro.style.display = "none";
        window.location.href = "registro.html";
    }, 3000);

}
);

//accion del link de la navbar
linkLogin.addEventListener("click", function (event) {
    event.preventDefault();

    //muestra mensaje de exito
    mensajeRedirigirLogin.textContent = "Redirigiendo a Iniciar Sesión de Alke Wallet...";
    mensajeRedirigirLogin.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al login
    setTimeout(() => {
        mensajeRedirigirLogin.style.display = "none";
        window.location.href = "login.html";
    }, 3000);

}
);