const formulario = document.querySelector("#formulario_depositar");
const modalExitoElemento = document.querySelector("#modal-deposito-exitoso");
const modalErrorElemento = document.querySelector("#modal-deposito-error");

const modalExito = new bootstrap.Modal(modalExitoElemento);
const modalError = new bootstrap.Modal(modalErrorElemento);

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const monto = parseInt(document.querySelector("#deposito").value);

    if (monto >= 1000 && monto <= 10000000) {
        //recuperar saldo actual
        let saldoActual = parseInt(localStorage.getItem("saldo")) || 0;

        //sumar deposito al saldo actual
        const nuevoSaldo = saldoActual + monto;
        localStorage.setItem("saldo", nuevoSaldo);

        //guardar movimiento como texto simple
        let movimientos = localStorage.getItem("movimientos") || "";
        movimientos += `Depósito en cuenta de $${monto}\n`;
        localStorage.setItem("movimientos", movimientos);

        document.querySelector("#deposito_exitoso").textContent = monto;
        document.querySelector("#nuevo_saldo_con_deposito").textContent = nuevoSaldo;
        modalExito.show();

    } else {
        document.querySelector("#deposito_cancelado").textContent = monto;
        modalError.show();

    }

});

modalExitoElemento.addEventListener("hidden.bs.modal", function () {
    // Limpia el formulario cuando se cierra ña modal exito
    formulario.reset();
});

modalErrorElemento.addEventListener("hidden.bs.modal", function () {
    // Limpia el formulario cuando se cierra la modal error
    formulario.reset();
});

const mensajeError = document.querySelector("#mensaje_error");
const mensajeRedirigirMovimientos = document.querySelector("#mensaje_redirigir_mov");
const mensajeRedirigirTransferirNuevo = document.querySelector("#mensaje_redirigir_transf_nuevo");
const mensajeRedirigirTransferirAgenda = document.querySelector("#mensaje_redirigir_transf_agenda");
const mensajeRedirigirLogout = document.querySelector("#mensaje_redirigir_logout");
const mensajeRedirigirMenu = document.querySelector("#mensaje_redirigir_menu");
const linkMov = document.querySelector("#link_mov");
const linkTransferirNuevo = document.querySelector("#link_transf_nuevo");
const linkTransferirAgenda = document.querySelector("#link_transf_agenda");
const linkLogout = document.querySelector("#link_logout");
const linkMenu = document.querySelector("#link_menu");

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

}
);

//accion del link menu de la navbar
linkMenu.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirMenu.textContent = "Redirigiendo a Menú Principal de Alke Wallet...";
    mensajeRedirigirMenu.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al home de laaplicacion
    setTimeout(() => {
        mensajeRedirigirMenu.style.display = "none";
        window.location.href = "menu.html";
    }, 3000);

}
);

