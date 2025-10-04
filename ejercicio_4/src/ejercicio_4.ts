class CuentaBancaria {
  titular: string;
  private saldo: number;

  constructor(titular: string) {
    this.titular = titular;
    this.saldo = 0;
  }

  depositar(monto: number): void {
    if (typeof monto !== 'number' || monto <= 0) {
      console.error("Error: el monto a depositar debe ser un número positivo.");
      return;
    }
    this.saldo += monto;
    console.log(`Depósito: ${monto}. Nuevo saldo: ${this.saldo}`);
  }

  retirar(monto: number): void {
    if (typeof monto !== 'number' || monto <= 0) {
      console.error("Error: el monto a retirar debe ser un número positivo.");
      return;
    }
    if (monto > this.saldo) {
      console.error("Error: saldo insuficiente.");
      return;
    }
    this.saldo -= monto;
    console.log(`Retiro: ${monto}. Saldo restante: ${this.saldo}`);
  }

  consultarSaldo(): void {
    console.log(`Saldo actual de ${this.titular}: ${this.saldo}`);
  }
}

// Prueba
const cuenta = new CuentaBancaria("Sofía");
cuenta.depositar(1000);
cuenta.retirar(200);
cuenta.retirar(1000); // debe mostrar "saldo insuficiente"
cuenta.consultarSaldo();
