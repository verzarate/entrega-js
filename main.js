const stockDisponible = 5;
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
const cantidad = pedirCantidad(stockDisponible);

if (cantidadValida(cantidad, stockDisponible)) {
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

    
const juegosEnStock = ["Fifa", "GTA V", "Call of Duty", "Fortnite", "Mario Bross"];

juegosEnStock.push("Roblox");
juegosEnStock.unshift("Tetris");

const agotado = juegosEnStock.pop();
console.log(`Se ha eliminado el elemento: ${agotado}`);

const buscado = prompt("¿Que juego queres buscar?");

if (juegosEnStock.includes(buscado)) {
    const posicion = juegosEnStock.indexOf(buscado);
    console.log(`✅ "${buscado}" esta en stock, en la posicion ${posicion}`);
    } else {
        console.log(`❌ "${buscado}" no esta en stock`);
}


juegosEnStock.splice(2,1, "Los Sims");

function listarStock(lista) {
    console.log("--- Stock Actual ---");
    for (const juego of lista) {
        console.log(`Juego: ${juego}`);
        }
        console.log(`Total: ${lista.length} juegos`);
}

listarStock(juegosEnStock);

