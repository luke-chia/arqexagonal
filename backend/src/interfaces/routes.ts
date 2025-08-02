import express from 'express';
import { PrismaAccountRepository } from '../infrastructure/PrismaAccountRepository';
import { TransferService } from '../application/TransferService';

const router = express.Router();
const repo = new PrismaAccountRepository();
const service = new TransferService(repo);

router.post('/transfer', async (req, res) => {
  const { from, to, amount } = req.body;
  try {
    await service.execute(Number(from), Number(to), Number(amount));
    res.status(200).send({ success: true });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
    res.status(400).send({ error: errorMessage });
  }
});

export default router;