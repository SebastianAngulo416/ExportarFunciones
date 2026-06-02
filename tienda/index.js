const { Usuario, UsuarioVIP } = require('./usuario.js');
const { Producto, ProductoDigital } = require('./producto.js');


// Usuarios:

let cliente1 = new Usuario("Sebastian", "sebastian123@email.com");

let cliente2 = new Usuario("Erika", "Erika123@gmail.com", "Administrador");

let cliente3 = new UsuarioVIP("Jose", "Jose@email.com", "Gold");


cliente1.desactivar();


// Producto:

let producto1 = new Producto("Silla", 4000, "mueble");

let producto2 = new Producto("Computador", 50000, "Tecnologia");


let productoDigital1 = new Producto("Curso Udemy", 20000, "De por vida");
let productoDigital2 = new Producto("Antivirus Kapersky", 150000, "Anual");

console.log(`Precio base: $${producto1.precio}`);
console.log(`Precio con descuento: $${producto1.aplicarDescuento(20)}`);


console.log(producto1.tarjeta());
console.log(producto2.tarjeta());
console.log(productoDigital1.tarjeta());
console.log(productoDigital2.tarjeta());



console.log(cliente1.resumen());
console.log(cliente2.resumen());
console.log(cliente3.resumen());





