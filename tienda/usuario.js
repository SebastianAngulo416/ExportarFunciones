class Usuario{
    constructor(nombre, email, rol = "Cliente"){
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo(){
        return `Hola, soy ${this.nombre} y mi rol es ${this.rol}`;
    }
    desactivar(){
        this.activo = false;
        return "Usuario desactivado";
    }

    resumen(){

        return `
            Nombre: ${this.nombre}
            Email: ${this.email}
            Rol: ${this.rol}
            Estado: ${this.activo ? "Activo" : "Inactivo"}
        `;
    }
}

class UsuarioVIP extends Usuario{
    constructor(nombre, email, membresia){
        super(nombre, email, "Cliente VIP");
        this.membresia = membresia;
    }

    saludo(){
        return `Hola ${this.rol},${this.nombre} su membresía actual es ${this.membresia}`;
    }

    beneficios(){
        return `Los usuarios con la membresia ${this.membresia} sus compras tienen un descuento del 30%`;
    }


}

module.exports = {Usuario, UsuarioVIP}; 