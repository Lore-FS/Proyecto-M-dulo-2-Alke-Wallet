const listaMovimientosHTML = document.querySelector("#lista_movimientos");

let movimientosGuardados = localStorage.getItem("movimientos") || "";

//no hemos visto arreglos aun, pedi ayuda a copilot y chat gpt para esta parte de ir agregando los nuevos movimientos
if (movimientosGuardados.trim() !== "") {

    const movimientos = movimientosGuardados.trim().split("\n");

    for (let i = 0; i < movimientos.length; i++) {

        const movimiento = movimientos[i];

        if (movimiento.trim() !== "") {

            const item = document.createElement("li");

            if (movimiento.toLowerCase().includes("depósito")) {
                item.classList.add("ingreso");
                item.textContent = `🟢 ${movimiento}`;
            } else {
                item.classList.add("egreso");
                item.textContent = `🔴 ${movimiento}`;
            }

            listaMovimientosHTML.appendChild(item);
        }
    }
}

const mensajeRedirigirDepositar = document.querySelector("#mensaje_redirigir_depositar");
const mensajeRedirigirTransferirNuevo = document.querySelector("#mensaje_redirigir_transf_nuevo");
const mensajeRedirigirTransferirAgenda = document.querySelector("#mensaje_redirigir_transf_agenda");
const mensajeRedirigirLogout = document.querySelector("#mensaje_redirigir_logout");
const mensajeRedirigirMenu = document.querySelector("#mensaje_redirigir_menu");
const linkDepositar = document.querySelector("#link_depositar");
const linkTransferirNuevo = document.querySelector("#link_transf_nuevo");
const linkTransferirAgenda = document.querySelector("#link_transf_agenda");
const linkLogout = document.querySelector("#link_logout");
const linkMenu = document.querySelector("#link_menu");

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

//accion del link transferir nuevo de la navbar
linkTransferirAgenda.addEventListener("click", function (event) {
    event.preventDefault();
    //muestra mensaje de exito
    mensajeRedirigirTransferirAgenda.textContent = "Redirigiendo a Transferir a Contacto desde Agenda Alke Wallet...";
    mensajeRedirigirTransferirAgenda.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige a la pagina de transferir a contacto en agenda de la aplicacion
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
