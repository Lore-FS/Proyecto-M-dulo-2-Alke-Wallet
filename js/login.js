//credenciales predefinidas
const usuarioValido = "front.end@gmail.com";
const claveValida = "12345678";

//guardar este usuario predefinido en el localStorage para usarlo después
localStorage.setItem("usuarioValido", usuarioValido);
localStorage.setItem("password", claveValida);

//referencias de conexion al html
const formularioLogin = document.querySelector("#login_form");
const mensajeError = document.querySelector("#mensaje_error");
const mensajeRedirigirHome = document.querySelector("#mensaje_redirigir_home");
const mensajeRedirigirMenu = document.querySelector("#mensaje_redirigir_menu");
const linkHome = document.querySelector("#link_home");

//evento sobre el formularion con la acción de presionar el boton de Iniciar Sesión o Login
formularioLogin.addEventListener("submit", function (event) {
    event.preventDefault();//evita envio automatico del formulario 

    //obtener los valores ingresados en el formulario por el usuario
    const email = document.querySelector("#correo").value;
    const password = document.querySelector("#contrasena").value;

    //validacion de credenciales
    if (email === usuarioValido && password === claveValida) {
        //muestra mensaje de exito
        mensajeRedirigirMenu.textContent = "Correo y Contaseña correctos. Bienvenid@ a Alke Wallet.";
        mensajeRedirigirMenu.style.display = "block";

        //oculta el mensaje despues de 3 segundos y redirige al menu
        setTimeout(() => {
            mensajeRedirigirMenu.style.display = "none";
            window.location.href = "menu.html";
        }, 3000);

    } else {
        //si no son corectas, muetsra mensaje de error
        mensajeError.textContent = "Correo y/o Contraseña incorrectos. Por favor, intente nuevamente.";
        mensajeError.style.display = "block";

        //oculta el mensaje de error despues de 3 segundos
        setTimeout(() => {
            mensajeError.style.display = "none";
        }, 3000);

        //limpia el formulario
        formularioLogin.reset();
    }
});

//accion del link home de la navbar
linkHome.addEventListener("click", function (event) {
    event.preventDefault();

    //muestra mensaje de exito
    mensajeRedirigirHome.textContent = "Redirigiendo a Home de Alke Wallet...";
    mensajeRedirigirHome.style.display = "block";

    //oculta el mensaje despues de 3 segundos y redirige al home de laaplicacion
    setTimeout(() => {
        mensajeRedirigirHome.style.display = "none";
        window.location.href = "index.html"; 
    }, 3000);
   
}
);