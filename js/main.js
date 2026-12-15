const STOCK_DISPONIBLE = 5;
let intentos = 0;
let compraConfirmada = false;

while (intentos <3 && !compraConfirmada) {
const cantidad = parseInt(prompt("Bienvenido! Solo quedan " + STOCK_DISPONIBLE + " juegos disponibles. ¿Cuantos deseas comprar?"));

if (cantidad <= STOCK_DISPONIBLE && cantidad > 0) {
compraConfirmada = true;
console.log("Compra confirmada por " + cantidad + " juegos. ¡Gracias por tu compra!");
} else {
intentos = intentos + 1;
console.log("Lo sentimos! Cantidad invalida o sin stock. Intentos restantes: " + (3 - intentos));
}
}

if (!compraConfirmada) {
console.log("Tu reserva fue cancelada por demasiados intentos fallidos.");
}

    
