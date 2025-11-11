alert("Bienvenido/a a la página de operaciones");

        function multiplicar() {
            let a = parseFloat(prompt("Ingrese el primer número:"));
            let b = parseFloat(prompt("Ingrese el segundo número:"));
            alert("El resultado de la multiplicación es: " + (a * b));
        }

        function exponente() {
            let num = parseFloat(prompt("Ingrese un número:"));
            alert("El resultado al cuadrado es: " + (num ** 2));
        }

        function restar() {
            let a = parseFloat(prompt("Ingrese el primer número:"));
            let b = parseFloat(prompt("Ingrese el segundo número:"));
            alert("El resultado de la resta es: " + (a - b));
        }