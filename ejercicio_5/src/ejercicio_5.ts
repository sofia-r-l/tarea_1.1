enum DiaSemana {
  Lunes = "Lunes",
  Martes = "Martes",
  Miercoles = "Miércoles",
  Jueves = "Jueves",
  Viernes = "Viernes",
  Sabado = "Sábado",
  Domingo = "Domingo"
}

function esFinDeSemana(dia: DiaSemana): boolean {
  switch (dia) {
    case DiaSemana.Sabado:
    case DiaSemana.Domingo:
      return true;
    default:
      return false;
  }
}

console.log("Lunes ¿fin de semana?:", esFinDeSemana(DiaSemana.Lunes));   // false
console.log("Sábado ¿fin de semana?:", esFinDeSemana(DiaSemana.Sabado)); // true
