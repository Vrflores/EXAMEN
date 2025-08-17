function mostrarDatos() {
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;
    let fecha = document.getElementById("fecha").value;
    let mensaje = document.getElementById("mensaje").value;

    alert("Datos Ingresados:\n\n" +
          "Nombre: " + nombre + "\n" +
          "Apellido: " + apellido + "\n" +
          "Teléfono: " + telefono + "\n" +
          "Correo: " + correo + "\n" +
          "Fecha de Nacimiento: " + fecha + "\n" +
          "Mensaje: " + mensaje);
}
