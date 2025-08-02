import { Account } from "./Account";

export interface AccountRepository {
  findById(id: number): Promise<Account>;
  save(account: Account): Promise<void>;
}