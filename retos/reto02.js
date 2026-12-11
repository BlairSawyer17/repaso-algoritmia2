const cantidad = 12, ventaDiaria = 8;
let porcentaje, stock = 50, totalVendido = 0;

if (cantidad >= 10){
    porcentaje = 15;
}else if(cantidad <= 9 && cantidad >= 5){
    porcentaje = 10;
}else{
    porcentaje = 0;
}

const tipo = cantidad >=10 ? "mayorista" : "al dedal";

console.log(`Cantidad: ${cantidad} | Descuento: ${porcentaje}% | Compra ${tipo}`);

for(let dia = 1; dia <= 7; dia++){
    if(stock < ventaDiaria){
        console.log(`Día ${dia}: stock insuficiente (${stock}). ¡Hay que reabastecer!`);
        break;
    }else{
        stock -= ventaDiaria;
        totalVendido += ventaDiaria;
        console.log(`Día ${dia}: se vendieron ${ventaDiaria}, quedan ${stock}`);
    }
}

console.log(`Total vendido: ${totalVendido}`);