import { PrismaClient } from '@prisma/client';
import { AccountRepository } from '../domain/AccountRepository';
import { Account } from '../domain/Account';

const prisma = new PrismaClient();

export class PrismaAccountRepository implements AccountRepository {
  async findById(id: number): Promise<Account> {
    const data = await prisma.account.findUnique({ where: { id } });
    if (!data) throw new Error("Cuenta no encontrada");
    return new Account(data.id, data.name, data.balance);
  }

  async save(account: Account): Promise<void> {
    await prisma.account.update({
      where: { id: account.id },
      data: { balance: account.balance },
    });
  }
}