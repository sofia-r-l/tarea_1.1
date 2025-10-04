enum EstadoProducto {
  Disponible = "Disponible",
  Agotado = "Agotado",
  Descontinuado = "Descontinuado"
}

type IDProducto = string | number;

interface Producto {
  id: IDProducto;
  nombre: string;
  precio: number;
  estado: EstadoProducto;
  descripcion?: string;
}

function mostrarDetallesProducto(p: Producto): void {
  console.log("----- Producto -----");
  console.log(`ID: ${p.id}`);
  console.log(`Nombre: ${p.nombre}`);
  console.log(`Precio: $${p.precio.toFixed(2)}`);
  console.log(`Estado: ${p.estado}`);
  if (p.descripcion) console.log(`Descripción: ${p.descripcion}`);
  console.log("--------------------\n");
}

// Dos productos (uno con id numérico, otro con id string)
const producto1: Producto = {
  id: 1,
  nombre: "Leche Entera 1L",
  precio: 1.20,
  estado: EstadoProducto.Disponible,
  descripcion: "Envase 1 litro, caduca en 7 días"
};

const producto2: Producto = {
  id: "A-202",
  nombre: "Coca Cola 500ml",
  precio: 0.99,
  estado: EstadoProducto.Agotado
};

mostrarDetallesProducto(producto1);
mostrarDetallesProducto(producto2);