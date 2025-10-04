function repetirNombre(nombre: string, veces: number): string[] {
  if (!Number.isInteger(veces) || veces <= 0) {
    // opción: lanzar error o devolver array vacío
    return [];
  }
  return Array(veces).fill(nombre);
}

console.log(repetirNombre("Sofía", 3));
console.log(repetirNombre("Felipe", 1));
