import { AccountRepository } from "../domain/AccountRepository";

export class TransferService {
  constructor(private readonly accountRepo: AccountRepository) {}

  async execute(fromId: number, toId: number, amount: number) {
    const from = await this.accountRepo.findById(fromId);
    const to = await this.accountRepo.findById(toId);

    from.withdraw(amount);
    to.deposit(amount);

    await this.accountRepo.save(from);
    await this.accountRepo.save(to);
  }
}