//recuperar correo usuario desde localStorage
const correoUsuario = localStorage.getItem("usuarioValido");

//mostrar usuario en pantalla de menu
document.querySelector("#correo_usuario").textContent = correoUsuario ? correoUsuario : "Invitad@";

//mostar saldo disponible
let saldo=localStorage.getItem("saldo");
if(!saldo){
    saldo=0; //inicializa en cero el saldo si no hay guardado en la memoria
}

document.querySelector("#saldo_disponible").innerHTML=`<span>$${saldo} CLP</span>`;

//referencias de conexion al html
const mensajeError = document.querySelector("#mensaje_error");
const mensajeRedirigirDepositar = document.querySelector("#mensaje_redirigir_depositar");
const mensajeRedirigirMovimientos = document.querySelector("#mensaje_redirigir_mov");
const mensajeRedirigirTransferirNuevo = document.querySelector("#mensaje_redirigir_transf_nuevo");
const mensajeRedirigirTransferirAgenda = document.querySelector("#mensaje_redirigir_transf_agenda");
const mensajeRedirigirLogout = document.querySelector("#mensaje_redirigir_logout");
const linkDepositar = document.querySelector("#link_depositar");
const linkMov = document.querySelector("#link_mov");
const linkTransferirNuevo = document.querySelector("#link_transf_nuevo");
const linkTransferirAgenda = document.querySelector("#link_transf_agenda");
const linkLogout = document.querySelector("#link_logout");

//accion del link depositar de la navbar
linkDepositar.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirDepositar.textContent = "Redirigiendo a Depositar en Alke Wallet...";
    mensajeRedirigirDepositar.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a pagina depositar de la aplicacion
    setTimeout(() => {
        mensajeRedirigirDepositar.style.display = "none";
        window.location.href = "depositar.html";
    }, 3000);

}
);

//accion del link movimientos de la navbar
linkMov.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirMovimientos.textContent = "Redirigiendo a Últimos Movimientos en Alke Wallet...";
    mensajeRedirigirMovimientos.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a pagina de movimientos de la aplicacion
    setTimeout(() => {
        mensajeRedirigirMovimientos.style.display = "none";
        window.location.href = "movimientos.html";
    }, 3000);

}
);

//accion del link transferir nuevo de la navbar
linkTransferirNuevo.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirTransferirNuevo.textContent = "Redirigiendo a Transferir a Nuevo Contacto en Alke Wallet...";
    mensajeRedirigirTransferirNuevo.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a la pagina de transferir a nuevo contacto de la aplicacion
    setTimeout(() => {
        mensajeRedirigirTransferirNuevo.style.display = "none";
        window.location.href = "transferir-nuevo.html";
    }, 3000);

}
);

//accion del link transferir agenda de la navbar
linkTransferirAgenda.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirTransferirAgenda.textContent = "Redirigiendo a Transferir a Contacto en Agenda en Alke Wallet...";
    mensajeRedirigirTransferirAgenda.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a la pagina de trasnferir a contacto de la aplicacion
    setTimeout(() => {
        mensajeRedirigirTransferirAgenda.style.display = "none";
        window.location.href = "transferir-agenda.html";
    }, 3000);

}
);

//accion del link logout de la navbar
linkLogout.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirLogout.textContent = "Cerrando Sesión y redirigiendo a Home de Alke Wallet...";
    mensajeRedirigirLogout.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al home de laaplicacion
    setTimeout(() => {
        mensajeRedirigirLogout.style.display = "none";
        window.location.href = "index.html";
    }, 3000);
    
    // localStorage.clear();
}
);