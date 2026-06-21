//modales transferencia exitosa o error
const modalExitoElemento = document.querySelector("#modal-transferencia-exitosa");
const modalErrorElemento = document.querySelector("#modal-transferencia-error");

const modalExito = new bootstrap.Modal(modalExitoElemento);
const modalError = new bootstrap.Modal(modalErrorElemento);

// formulario agregar contacto para transferir
const formContacto = document.querySelector("#formulario_transferencia_nuevo");

// Guardar contacto en localStorage con el mismo formato y orden del select
formContacto.addEventListener("submit", (event) => {
    event.preventDefault();

    let saldoActual = parseInt(localStorage.getItem("saldo")) || 0;

    const nombre = document.querySelector("#nombre_completo").value;
    const rut = document.querySelector("#rut").value;
    const email = document.querySelector("#correo").value;
    const banco = document.querySelector("#banco").value;
    const tipoCuenta = document.querySelector("#tipo_cuenta").value;
    const nroCuenta = document.querySelector("#nro_cuenta").value;
    const monto = parseInt(document.querySelector("#transferencia").value);
    const mensaje = document.querySelector("#mensaje").value;

    const contactoNuevo = `${nombre} | ${rut} | ${email} | ${banco} | Cuenta ${tipoCuenta} | ${nroCuenta}`;

    // Revisar localStorage si hay guardados, guardar nuevo contacto en local storage
    let contactos = localStorage.getItem("contactos") || "";
    contactos += contactoNuevo + "\n";
    localStorage.setItem("contactos", contactos);

    //revisar si es exitosa o no la transferencia
    if (monto >= 1000 && monto <= 10000000) {

        if (monto <= saldoActual) {
            const nuevoSaldo = saldoActual - monto;
            localStorage.setItem("saldo", nuevoSaldo);

            //movimientos busca si hay guardados o esta vacio el localstorage
            let movimientos = localStorage.getItem("movimientos") || "";
            //agregar nuevo a lista de movimientos como texto simple y con salto de linea
            movimientos += `Transferencia a ${nombre} de $${monto}\n`;
            //actualiza movimientos en localstorage
            localStorage.setItem("movimientos", movimientos);

            document.querySelector("#transferencia_exitosa").textContent = monto;
            document.querySelector("#nuevo_saldo_con_transferencia").textContent = nuevoSaldo;
            document.querySelector("#nuevo_contacto").textContent = nombre;
            modalExito.show();

        } else {

            document.querySelector("#transferencia_cancelada").textContent = monto;
            document.querySelector("#saldo_actual_transf_cancelada").textContent = saldoActual;
            modalError.show();
        }

    } else {
        // Limpia el formulario
        formContacto.reset();
    }
});

modalExitoElemento.addEventListener("hidden.bs.modal", function () {
    formContacto.reset();
});

modalErrorElemento.addEventListener("hidden.bs.modal", function () {
    formContacto.reset();
});

const mensajeError = document.querySelector("#mensaje_error");
const mensajeRedirigirMovimientos = document.querySelector("#mensaje_redirigir_mov");
const mensajeRedirigirDepositar = document.querySelector("#mensaje_redirigir_depositar");
const mensajeRedirigirTransferirAgenda = document.querySelector("#mensaje_redirigir_transf_agenda");
const mensajeRedirigirLogout = document.querySelector("#mensaje_redirigir_logout");
const mensajeRedirigirMenu = document.querySelector("#mensaje_redirigir_menu");
const linkMov = document.querySelector("#link_mov");
const linkDepositar = document.querySelector("#link_depositar");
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

//accion del link depositar de la navbar
linkDepositar.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirDepositar.textContent = "Redirigiendo a Depositar en Alke Wallet...";
    mensajeRedirigirDepositar.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a la pagina de trasnferir a contacto de la aplicacion
    setTimeout(() => {
        mensajeRedirigirDepositar.style.display = "none";
        window.location.href = "depositar.html";
    }, 3000);

}
);

//accion del link transferir agenda de la navbar
linkTransferirAgenda.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirTransferirAgenda.textContent = "Redirigiendo a Transferir a Contacto en Alke Wallet...";
    mensajeRedirigirTransferirAgenda.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a la pagina de transferir a nuevo contacto de la aplicacion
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
