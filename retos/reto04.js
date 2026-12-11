const producto = {
  codigo: "P-001",
  nombre: "Cuaderno argollado",
  precio: 8500,
  stock: 12,
  categoria: "cuadernos",
  proveedor: {
    nombre: "Distribuidora Norte",
    telefono: "604 444 1234"
  },
  describir() {
    return `${this.nombre} (${this.codigo}) - $${this.precio} - ${this.stock} uds`;
  },
  leer(){
    console.log(this.nombre);
    console.log(this.categoria);
    const campo = "categoria";
    console.log(this.proveedor.nombre);
  },
  modificar(){
    this.precio = 9000;
    this.color = "azul";
  },
  consultar(){
    console.log(producto.describir());
    console.log("stock" in producto);
    console.log(producto.descuento);
  }
};

producto.describir();
producto.leer();
producto.modificar();
producto.consultar();

for(const clave in producto){
    if(typeof(producto[clave]) === "object" || typeof(producto[clave]) === "function"){
        continue;
    }else{
        console.log(`${clave}: ${producto[clave]}`);
    }
}

const alias = producto;
alias.stock = 5;
console.log(producto.stock); // predicción: Alias no copia los atributos, funciones ni claves del objeto producto sino que guarda su dirección en memoria por lo que alias.stock = 5 también cambia el stock del objeto producto por lo que imprime 5.

const copia = { ...producto };
copia.stock = 100;
console.log(producto.stock); // predicción: el spread crea una copia de producto por lo que al asignarle a esa copia.stock = 100 cambia la copia y no el objeto original así que imprimiría 5 ya que el stock fue cambiabiado con alias, el stock que vale 100 es el de copia.stock

