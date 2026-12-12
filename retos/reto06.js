const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
  { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
  { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
  { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
  { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
  { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];

inventario.filter((p) => p.stock < 5).forEach((p)=> console.log(`Reabastecer: ${p.nombre} (${p.stock})`));

const catArte = inventario.filter((p) => p.categoria === "arte").map((p)=> p.nombre);
console.log(catArte);

const encontrar = inventario.find((p)=> p.codigo === "P-004");
console.log(`${encontrar.nombre}`);

console.log(inventario.some((p)=> p.stock === 0));

const totalUni = inventario.reduce((acc, p)=> acc + p.stock, 0);
console.log(`Total de unidades: ${totalUni}`)

const valorInv = inventario.reduce((acc, p)=> acc +(p.precio*p.stock),0);
console.log(`Valor del inventario: $${valorInv}`);

const copia = [...inventario].sort((a, b) => a.precio-b.precio).map((p)=> p.nombre);
console.log(copia.join(" < "));

console.log(inventario[0].nombre);

/* Me resulta más fácil de leer el reto 05; pero solo porque la semántica es muy similar a una lectura, te dice qué hace cada paso casi que literalmente; pero prefiero cómo se ve el reto 06. El reto 06 se ve más ordenado y bonito, que sas no tan intuitivo; pero si sabes qué hace cada método es mucho más fácil de entender y te ahorra muchas líneas de código. */