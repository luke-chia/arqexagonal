export class Account {
  constructor(public id: number, public name: string, public balance: number) {}

  withdraw(amount: number) {
    if (this.balance < amount) throw new Error("Saldo insuficiente");
    this.balance -= amount;
  }

  deposit(amount: number) {
    this.balance += amount;
  }
}