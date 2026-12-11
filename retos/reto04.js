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
    
  }
};