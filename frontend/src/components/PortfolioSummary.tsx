import type { Portfolio, CryptoPrices, CryptoInfo } from '../types/crypto';

interface PortfolioSummaryProps {
  portfolio: Portfolio | null;
  prices: CryptoPrices | null;
  loading: boolean;
  cryptoList: CryptoInfo[];
}

export const PortfolioSummary = ({ portfolio, prices, loading, cryptoList }: PortfolioSummaryProps) => {
  if (loading || !portfolio) {
    return <div className="bg-gray-800 p-8 rounded-xl">Cargando portafolio...</div>;
  }

  // Calcular el valor total del fondo
  const calculateTotalValue = (): number => {
    if (!prices) return portfolio.usdBalance;

    const btcValue = portfolio.assets.bitcoin * prices.bitcoin.usd;
    const ethValue = portfolio.assets.ethereum * prices.ethereum.usd;
    const solValue = portfolio.assets.solana * prices.solana.usd;

    return portfolio.usdBalance + btcValue + ethValue + solValue;
  };

  const totalValue = calculateTotalValue();
  const cryptoValue = totalValue - portfolio.usdBalance;

  // Diferencia con saldo inicial
  const profitLoss = totalValue - 10000; 
  const profitLossPercent = ((profitLoss / 10000) * 100).toFixed(2);

  return (
    <div className="bg-gray-800 p-8 rounded-xl">
      <h2 className="text-2xl font-bold mb-6">📊 Tu Portafolio</h2>
      
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-8 rounded-xl text-center mb-8">
        <div className="text-sm opacity-90 mb-2">Valor Total del Fondo</div>
        <div className="text-4xl font-bold mb-2">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        <div className={`text-lg font-semibold ${profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {profitLoss >= 0 ? '+' : ''}{profitLossPercent}% ({profitLoss >= 0 ? '+' : ''}${profitLoss.toFixed(2)})
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-900 p-4 rounded-lg flex flex-col gap-2">
          <span className="text-sm text-gray-400">💵 Efectivo USD</span>
          <span className="text-xl font-bold">${portfolio.usdBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        <div className="bg-gray-900 p-4 rounded-lg flex flex-col gap-2">
          <span className="text-sm text-gray-400">💎 Valor en Cripto</span>
          <span className="text-xl font-bold">${cryptoValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Tenencias</h3>
        {cryptoList.map((crypto) => {
          const amount = portfolio.assets[crypto.id];
          const price = prices ? prices[crypto.id].usd : 0;
          const value = amount * price;

          return (
            <div key={crypto.id} className="flex justify-between items-center p-4 bg-gray-900 rounded-lg mb-3">
              <div className="flex flex-col gap-1">
                <span className="font-bold" style={{ color: crypto.color }}>{crypto.symbol}</span>
                <span className="text-sm text-gray-400">{amount.toFixed(8)} {crypto.symbol}</span>
              </div>
              <div className="text-lg font-semibold">
                ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
