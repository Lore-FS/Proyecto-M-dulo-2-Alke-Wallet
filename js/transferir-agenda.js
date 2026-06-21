const formulario = document.querySelector("#formulario_transferencia");
const agenda = document.querySelector("#agenda");
const modalExitoElemento = document.querySelector("#modal-transferencia-exitosa");
const modalErrorElemento = document.querySelector("#modal-transferencia-error");

const modalExito = new bootstrap.Modal(modalExitoElemento);
const modalError = new bootstrap.Modal(modalErrorElemento);

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const contactoAgenda = document.querySelector("#agenda").value;
    const monto = parseInt(document.querySelector("#transferencia").value);

    let saldoActual = parseInt(localStorage.getItem("saldo")) || 0;

    if (monto >= 1000 && monto <= 10000000) {

        if (monto <= saldoActual) {
            const nuevoSaldo = saldoActual - monto;
            localStorage.setItem("saldo", nuevoSaldo);

            //no hemos visto arreglos aun, pedi ayuda a copilot y chat gpt para esta parte de agregar los nuevos contactos en agenda
            //primero extrae solo el nombre del contacto
            const nombreContacto = contactoAgenda.split("|")[0].trim();

            //guardar movimiento como texto simple
            let movimientos = localStorage.getItem("movimientos") || "";
            movimientos += `Transferencia a ${nombreContacto} de $${monto}\n`;
            localStorage.setItem("movimientos", movimientos);

            // alert(`Transferencia realizada con éxito a ${contacto}.\nMonto: $${monto} CLP. \n Su nuevo saldo es: $${nuevoSaldo} CLP`);
            document.querySelector("#transferencia_exitosa").textContent = monto;
            document.querySelector("#nuevo_saldo_con_transferencia").textContent = nuevoSaldo;
            modalExito.show();

        } else {
            // alert(`Saldo insuficiente. Tu saldo actual es $${saldoActual} CLP`);
            document.querySelector("#transferencia_cancelada").textContent = monto;
            document.querySelector("#saldo_actual_transf_cancelada").textContent = saldoActual;
            modalError.show();
        }

    } else {
        // Limpia el formulario
        formulario.reset();
    }

});

modalExitoElemento.addEventListener("hidden.bs.modal", function () {
    // Limpia el formulario
    formulario.reset();
});

modalErrorElemento.addEventListener("hidden.bs.modal", function () {
    // Limpia el formulario
    formulario.reset();
});

// Rellenar agenda con contactos guardados
let contactosGuardados = localStorage.getItem("contactos") || "";

if (contactosGuardados.trim() !== "") {

    const listaContactos = contactosGuardados.split("\n");

    for (let i = 0; i < listaContactos.length; i++) {

        const contacto = listaContactos[i];

        if (contacto.trim() !== "") {

            const option = document.createElement("option");

            option.value = contacto;
            option.textContent = contacto;
            agenda.appendChild(option);
        }

    }

}

const mensajeError = document.querySelector("#mensaje_error");
const mensajeRedirigirMovimientos = document.querySelector("#mensaje_redirigir_mov");
const mensajeRedirigirTransferirNuevo = document.querySelector("#mensaje_redirigir_transf_nuevo");
const mensajeRedirigirDepositar = document.querySelector("#mensaje_redirigir_depositar");
const mensajeRedirigirLogout = document.querySelector("#mensaje_redirigir_logout");
const mensajeRedirigirMenu = document.querySelector("#mensaje_redirigir_menu");
const linkMov = document.querySelector("#link_mov");
const linkTransferirNuevo = document.querySelector("#link_transf_nuevo");
const linkDepositar = document.querySelector("#link_depositar");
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

