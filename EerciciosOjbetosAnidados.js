//Ejercicio 1
let producto = {
  detalles: {
    nombre: "Laptop",
    precio: 599.99,
    categoria: "Computacion"
  },
  inventario: {
    stock: 20,
    proveedor: "Zona Digital",
    ubicacion: "Almacen 1"
  },
  historial: {
    fechaIngreso: "2025-01-15",
    ultimaVenta: "2025-09-10",
    ventasTotales: 50
  }
};

console.log("Detalles:", producto.detalles);

producto.inventario.stock += 50;

producto.detalles.categoria = "Electronica";

let { nombre, precio } = producto.detalles;

console.log("Nombre:", nombre);
console.log("Precio:", precio);
console.log("Producto actualizado:", producto);

//Ejercicio 2
let libro = {
  informacion: {
    titulo: "Cien Años de Soledad",
    autor: "Gabriel Garca Marquez",
    genero: "Novela"
  },
  disponibilidad: {
    copias: 10,
    prestados: 3,
    ubicacion: "Pasillo A"
  },
  registro: {
    fechaPublicacion: "1967-05-30",
    fechaIngreso: "2020-02-10",
    ultimaRevision: "2024-06-01"
  }
};


console.log("Autor:", libro.informacion.autor);

let disponibles = libro.disponibilidad.copias - libro.disponibilidad.prestados;
console.log("Disponibles:", disponibles);

libro.registro.ultimaRevision = new Date().toISOString().split("T")[0];

libro.informacion.genero = "Clasico";

let { titulo } = libro.informacion;
let { ubicacion } = libro.disponibilidad;

console.log("Titulo:", titulo);
console.log("Ubicacion:", ubicacion);
console.log("Libro actualizado:", libro);
