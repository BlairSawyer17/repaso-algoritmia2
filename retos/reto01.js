const nombre = "Cuaderno argollado", precio = 8500, disponible = true, cantidad = 3, esClienteFrecuente = true;
let stock = 12, envioGratis = false;
const subtotal = precio * cantidad, iva = Math.round(subtotal * 0.19), total = subtotal + iva;

console.log(`Producto : ${nombre}`);
console.log(`Precio: $${precio}`);
console.log(`Stock: ${stock} unidades`);

console.log("typeof nombre: ",String(typeof(nombre)));
console.log("typeof precio: ",String(typeof(precio)));
console.log("typeof disponible: ",String(typeof(disponible)));

console.log(`Subtotal: $${subtotal}`);
console.log(`IVA: $${iva}`);
console.log(`Total: $${total}`);

const newStock = stock -= cantidad;

console.log(`Stock después de la venta: ${newStock}`);

const cajasLlenas = Math.floor(newStock/5);
const cuadernosSueltos = newStock % 5;

console.log(`Cajas completas: ${cajasLlenas}`);
console.log(`Cuadernos sueltos: ${cuadernosSueltos}`);

if(total >= 50000 || esClienteFrecuente){
    envioGratis = true;
}

console.log(`¿Envío gratis?: ${envioGratis}`);

// "5" + 3 deberá entregar como resultado 53 ya que al ser "5" un String el operador + concatena el "5" con el 3 y lo devuelve como string.
// "5" * 3 debería entregar como resultado 15 ya que el operador lógico * sí convierte el string a number si es posible por lo que sí multiplica y devuelve como number.
// "8500" === 8500 debería entregar false, ya que se está usando el comparador de igualdad absoluta, es decir que compara tanto el contenido como el tipo de dato y, aunque ambos tengan 8500 uno es un string y el otro un number por lo que no son iguales. Si se utilizara el comparador == sería true porque ese sí suele ignorar el tipo de dato.

console.log(`"5" + 3 -> ${"5" + 3}`);
console.log(`"5" * 3 -> ${"5" * 3}`);
console.log(`"8500" === 8500 -> ${"8500" === 8500}`)