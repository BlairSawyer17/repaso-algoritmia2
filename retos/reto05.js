const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
  { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
  { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
  { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
  { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
  { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];

for(let i = 0; i < inventario.length; i++){
    console.log(`${i}. ${inventario[i].codigo} | ${inventario[i].nombre} | $${inventario[i].precio} | ${inventario[i].stock} uds`);
}

let totalUnidades = 0;

for(const producto of inventario){
    totalUnidades += producto.stock;
}

console.log(`Total de unidades: ${totalUnidades}`);

let masCaro = inventario[0];

for(let i = 1; i < inventario.length; i++){
    if(inventario[i].precio > masCaro.precio){
        masCaro = inventario[i];
    }
}

console.log(`Más caro: ${masCaro.nombre} ($${masCaro.precio})`);

function buscarPorCodigo(inventario, codigo){
    let encontrado = null;
    for(const producto of inventario){
        if(producto.codigo === codigo){
            encontrado = producto;
            break;
        }
    }

    return encontrado;
}

function obtenerAgotados(inventario){
    const agotados = [];
    for(const producto of inventario){
        if(producto.stock === 0){
            agotados.push(producto.nombre);
        }
    }

    return agotados;
}

console.log(buscarPorCodigo(inventario, "P-005").nombre);
console.log(buscarPorCodigo(inventario, "P-999"));
console.log(obtenerAgotados(inventario));