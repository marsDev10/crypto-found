import { useState } from 'react';
import type { CryptoId, CryptoInfo, CryptoPrices } from '../types/crypto';

interface BuyFormProps {
  cryptoList: CryptoInfo[];
  prices: CryptoPrices | null;
  usdBalance: number;
  onBuy: (assetId: CryptoId, amountInUsd: number, currentPrice: number) => Promise<void>;
}

export const BuyForm = ({ cryptoList, prices, usdBalance, onBuy }: BuyFormProps) => {
    
  const [selectedAsset, setSelectedAsset] = useState<CryptoId>('bitcoin');
  const [amountInUsd, setAmountInUsd] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const amount = parseFloat(amountInUsd);
    
    if (isNaN(amount) || amount <= 0) {
      setMessage({ type: 'error', text: 'Ingresa un monto válido mayor a 0' });
      return;
    }

    if (amount > usdBalance) {
      setMessage({ type: 'error', text: `Saldo insuficiente. Disponible: $${usdBalance.toFixed(2)}` });
      return;
    }

    if (!prices) {
      setMessage({ type: 'error', text: 'Esperando precios de mercado...' });
      return;
    }

    const currentPrice = prices[selectedAsset].usd;

    try {
      setLoading(true);
      setMessage(null);
      await onBuy(selectedAsset, amount, currentPrice);
      
      const cryptoAmount = (amount / currentPrice).toFixed(8);
      setMessage({ 
        type: 'success', 
        text: `✅ Compra exitosa: ${cryptoAmount} ${cryptoList.find(crypto => crypto.id === selectedAsset)?.symbol} por $${amount.toFixed(2)}` 
      });
      setAmountInUsd('');
    } catch (err) {
      setMessage({ 
        type: 'error', 
        text: err instanceof Error ? err.message : 'Error al realizar la compra' 
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedCrypto = cryptoList.find(crypto => crypto.id === selectedAsset);
  const currentPrice = prices ? prices[selectedAsset].usd : 0;
  const estimatedAmount = amountInUsd ? (parseFloat(amountInUsd) / currentPrice).toFixed(8) : '0';

  return (
    <div className="bg-gray-800 p-8 rounded-xl">
      <h2 className="text-2xl font-bold mb-6">💰 Comprar Criptomonedas</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="asset" className="block mb-2 font-semibold text-gray-400">Selecciona Activo</label>
          <select 
            id="asset"
            value={selectedAsset} 
            onChange={(e) => setSelectedAsset(e.target.value as CryptoId)}
            disabled={loading}
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
          >
            {cryptoList.map((crypto) => (
              <option key={crypto.id} value={crypto.id}>
                {crypto.name} ({crypto.symbol})
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label htmlFor="amount" className="block mb-2 font-semibold text-gray-400">Monto en USD</label>
          <input 
            id="amount"
            type="number" 
            step="0.01"
            min="0"
            placeholder="Ej: 500"
            value={amountInUsd}
            onChange={(e) => setAmountInUsd(e.target.value)}
            disabled={loading}
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
          />
          <small className="block mt-2 text-gray-400 text-sm">Disponible: ${usdBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</small>
        </div>

        {amountInUsd && parseFloat(amountInUsd) > 0 && selectedCrypto && (
          <div className="bg-gray-900 p-4 rounded-lg mb-6 flex flex-col gap-2">
            <span className="text-gray-400">Recibirás aproximadamente:</span>
            <strong className="text-xl text-blue-400">{estimatedAmount} {selectedCrypto.symbol}</strong>
            <small className="text-gray-500">Precio actual: ${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</small>
          </div>
        )}

        <button 
          type="submit" 
          disabled={loading || !prices} 
          className="cursor-pointer active:scale-95 w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Procesando...' : '🚀 Invertir'}
        </button>

        {message && (
          <div className={`mt-4 p-4 rounded-lg font-medium ${message.type === 'success' ? 'bg-green-500/10 border border-green-500 text-green-400' : 'bg-red-500/10 border border-red-500 text-red-400'}`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
};
