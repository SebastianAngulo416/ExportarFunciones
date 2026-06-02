class Producto{
    constructor(nombre, precio, categoria){
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }   

    calcularTotal(){
        let total = this.precio * 1.19;
        return total;
    }

    aplicarDescuento(porcentaje){
        let precioDescuento = this.precio - (this.precio * porcentaje / 100);
        return precioDescuento;
    }

    resumen(){
        return `
            Precio Base: $ ${this.precio}
            Nombre del producto: ${this.nombre}
            Categoria: ${this.categoria}
        `;
    }

    tarjeta(){
        let total = (this.precio * 0.19) + this.precio;
        let informacion = `
            Nombre: ${this.nombre}
            Categoria: ${this.categoria}
            Precio con Iva: ${this.calcularTotal()}
        `;
    }
}

class ProductoDigital extends Producto{
    constructor(nombre, precio, licencia){
        super(nombre, precio, "Digital");
        this.licencia = licencia;
    }

    calcularTotal(){
        return this.precio;
    }

    tarjeta(){
        
        let informacion = `
            Nombre: ${this.nombre}
            Categoria: ${this.categoria}
            Precio: ${this.calcularTotal()}
        `;
    }

}

module.exports = { Producto, ProductoDigital};