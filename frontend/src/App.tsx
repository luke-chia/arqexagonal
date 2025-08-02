import { useState } from 'react';
import axios from 'axios';

export default function App() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');

  const transfer = async () => {
    try {
      await axios.post('http://localhost:3000/api/transfer', {
        from,
        to,
        amount: parseFloat(amount),
      });
      alert('Transferencia exitosa');
    } catch (e) {
      alert('Error en la transferencia');
    }
  };

  return (
    <div>
      <h1>Transferir Dinero</h1>
      <input placeholder="De (ID)" onChange={e => setFrom(e.target.value)} />
      <input placeholder="A (ID)" onChange={e => setTo(e.target.value)} />
      <input placeholder="Monto" onChange={e => setAmount(e.target.value)} />
      <button onClick={transfer}>Transferir</button>
    </div>
  );
}