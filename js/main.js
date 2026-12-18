const STOCK_DISPONIBLE = 5;
let intentos = 0;
let compraConfirmada = false;

function pedirCantidad(stockActual) {
const cantidad = parseInt(prompt("¡Bienvenido! Solo quedan " + stockActual + " juegos disponibles. ¿Cuantos deseas comprar?"));
    return cantidad;
}

const cantidadValida = (cantidad, stockActual) => cantidad <= stockActual && cantidad > 0;  
function mostrarMensaje(mensaje) {
console.log(mensaje);
} 

while (intentos <3 && !compraConfirmada) {
const cantidad = pedirCantidad(STOCK_DISPONIBLE);

if (cantidadValida(cantidad, STOCK_DISPONIBLE)) {
compraConfirmada = true;
mostrarMensaje("Compra confirmada por " + cantidad + " juegos. ¡Gracias por tu compra!");
} else {
intentos = intentos + 1;
mostrarMensaje("Lo sentimos! Cantidad invalida o sin stock. Intentos restantes: " + (3 - intentos));
}
}

if (!compraConfirmada) {
mostrarMensaje("Tu reserva fue cancelada por demasiados intentos fallidos.");
}

    
