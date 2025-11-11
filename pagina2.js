  alert("Bienvenido/a a la galería de imágenes");
        let edad = prompt("¿Cuántos años tienes?");
        if (edad > 20) {
            document.getElementById("mensajeEdad").innerHTML = "Tienes " + edad + " años, eres mayor de 20.";
        } else {
            document.getElementById("mensajeEdad").innerHTML = "Tienes " + edad + " años, eres menor de 20.";
        }