class Producto{
    constructor(codigo, nombre, precio, stock){
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
    describir(){
        return `${this.codigo} | ${this.nombre} | $${this.precio} | ${this.stock} uds`;
    }
    estaDisponible(){
        if(this.stock > 0){
            return true;
        }else{
            return false;
        }
    }
    vender(cantidad){
        if(cantidad > this.stock){
            throw new Error(`Stock insuficiente de ${this.nombre}: hay ${this.stock}`);
        }else{
            return this.stock -= cantidad;
        }
    }
}

const cuaderno = new Producto("P-001", "Cuaderno argollado", 8500, 12);
const lapiz = new Producto("P-002", "Lápiz HB", 1200, 40);
const colores = new Producto("P-004", "Colores x12", 14500, 0);

console.log(cuaderno.describir());
console.log(colores.describir());
console.log(cuaderno.vender(2));
console.log(lapiz.stock);
try{
    colores.vender(1);
}catch(error){
    console.log(`Error: ${error.message}`);
}

const catalogo = [cuaderno, lapiz, colores];

const disponible = catalogo.filter((p)=> p.estaDisponible()).map((p)=>p.nombre);
console.log(disponible);

/* Clase sería como una plantilla con las propiedades que tendrían las instancias y los métodos que pueden utilizar, mientras que las instancias son los objetos creados a partir de la misma clase por lo que tienen las mismas propiedades; pero pueden tener diferentes valores. En la vida real se podría utilizar por ejemplo en la creación de los perfiles de usuario en una red social, la clase sería el formulario de registro y las instancias serían cada perfil. */