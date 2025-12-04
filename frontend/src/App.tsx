// Custom Hooks
import { useCryptoPrices } from './hooks/useCryptoPrices';
import { usePortfolio } from './hooks/usePortfolio';

// Components
import { PriceCard } from './components/PriceCard';
import { PortfolioSummary } from './components/PortfolioSummary';
import { BuyForm } from './components/BuyForm';
import { GridCardsSkeleton, GridSkeleton } from './components/LoadingSkeleton';

// Types and Interfaces
import type { CryptoInfo } from './types/crypto';

const CRYPTO_LIST: CryptoInfo[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', color: '#f7931a' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', color: '#627eea' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', color: '#14f195' },
];

function App() {
  const { prices, loading: pricesLoading, error: pricesError, lastUpdate, refetch: refetchPrices } = useCryptoPrices();
  const { portfolio, loading: portfolioLoading, error: portfolioError, buyAsset, resetPortfolio } = usePortfolio();

  const handleBuy = async (assetId: Parameters<typeof buyAsset>[0]['assetId'], amountInUsd: number, currentPrice: number) => {
    await buyAsset({ assetId, amountInUsd, currentPrice });
  };

  return (
    <div className="mx-auto min-h-screen flex flex-col">
      <header className="py-6 px-4 lg:py-8 lg:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col items-center gap-4 lg:hidden">
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-bold mb-1 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                🚀 Crypto-Fund Manager
              </h1>
              <p className="text-gray-400 text-sm sm:text-base">Dashboard de Inversión en Tiempo Real</p>
            </div>
            
            {lastUpdate && (
              <small className="text-gray-400 text-xs sm:text-sm">
                Última actualización: {lastUpdate.toLocaleTimeString()}
              </small>
            )}
            
            <div className="flex gap-2 w-full sm:w-auto">
              <button 
                onClick={refetchPrices} 
                className="active:scale-95 flex-1 sm:flex-none cursor-pointer px-4 py-2 text-sm bg-gray-800 text-white border border-gray-600 rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
                disabled={pricesLoading}
              >
                🔄 Actualizar
              </button>
              <button 
                onClick={resetPortfolio} 
                className="active:scale-95 flex-1 sm:flex-none cursor-pointer px-4 py-2 text-sm bg-red-500/10 text-red-400 border border-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
              >
                ♻️ Reiniciar
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-between">
            <div className="text-left">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                🚀 Crypto-Fund Manager
              </h1>
              <p className="text-gray-400 text-lg">Dashboard de Inversión en Tiempo Real</p>
            </div>
            
            <div className="text-center">
              {lastUpdate && (
                <small className="block text-white font-bold text-lg">
                  Última actualización: {lastUpdate.toLocaleTimeString()}
                </small>
              )}
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={refetchPrices} 
                className="cursor-pointer px-6 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
                disabled={pricesLoading}
              >
                🔄 Actualizar Precios
              </button>
              <button 
                onClick={resetPortfolio} 
                className="cursor-pointer px-6 py-2 bg-red-500/10 text-red-400 border border-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"
              >
                ♻️ Reiniciar Portafolio
              </button>
            </div>
          </div>
        </div>
      </header>

      {(pricesError || portfolioError) && (
        <div className="bg-red-500/10 border border-red-500 p-4 m-4 rounded-lg">
          {pricesError && <p className="text-red-400">⚠️ Error de precios: {pricesError}</p>}
          {portfolioError && <p className="text-red-400">⚠️ Error de portafolio: {portfolioError}</p>}
        </div>
      )}

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <section className="mb-8 lg:mb-12">
          {
            pricesLoading ? (
              <GridCardsSkeleton gridCols={3}/>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {CRYPTO_LIST.map((crypto) => (
                <PriceCard
                  key={crypto.id}
                  crypto={crypto}
                  price={prices?.[crypto.id]?.usd}
                  loading={pricesLoading}
                />
              ))}
            </div>
            )
          }
         
        </section>
          {
            portfolioLoading ? (
              <GridSkeleton gridCols={2} />
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
              <PortfolioSummary
              portfolio={portfolio}
              prices={prices}
              loading={portfolioLoading}
              cryptoList={CRYPTO_LIST}
              />
              <BuyForm
                cryptoList={CRYPTO_LIST}
                prices={prices}
                usdBalance={portfolio?.usdBalance || 0}
                onBuy={handleBuy}
              />
              </div>
            )
          }
      </main>
    </div>
  );
}

export default App;
