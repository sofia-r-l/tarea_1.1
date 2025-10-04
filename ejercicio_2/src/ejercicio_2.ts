interface Usuario {
  nombre: string;
  edad: number;
  email?: string;
}

function imprimirUsuario(u: Usuario): void {
  console.log("---- Usuario ----");
  console.log(`Nombre: ${u.nombre}`);
  console.log(`Edad: ${u.edad}`);
  console.log(`Email: ${u.email ?? "(no proporcionado)"}`);
  console.log("-----------------\n");
}

const usuarioConEmail: Usuario = {
    nombre: "Ana",
    edad: 25,
    email: "ana@email.com"
};
const usuarioSinEmail: Usuario = {
    nombre: "Luis",
    edad: 30
};

imprimirUsuario(usuarioConEmail);
imprimirUsuario(usuarioSinEmail);
