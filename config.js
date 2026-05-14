//Inicio de Sesion
function iniciarSesion() {
    var usuario = document.getElementById("usuario").value;
    var contrasena = document.getElementById("contrasena").value;
    var esValido = validarCredenciales(usuario, contrasena);


    if (esValido) {
        alert("Inicio de sesión exitoso");
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}


function validarCredenciales(usuario, contrasena) {
    if (usuario === "admin" && contrasena === "1234") {
        return true;
    }
    return false;
}