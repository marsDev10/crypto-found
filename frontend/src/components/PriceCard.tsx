import { FaBitcoin, FaEthereum } from 'react-icons/fa';
import { SiSolana } from 'react-icons/si';

import type { CryptoInfo } from '../types/crypto';

interface PriceCardProps {
  crypto: CryptoInfo;
  price: number | undefined;
  loading: boolean;
}

export const PriceCard = ({ crypto, price, loading }: PriceCardProps) => {
  return (
    <div 
      className="bg-gray-800 p-6 rounded-xl border-l-4"
      style={{ borderLeftColor: crypto.color }}
    >
      <div className="flex justify-between items-center mb-4">
        <section className='flex items-center gap-3'>
            { Icons[crypto.id] }
            <h3 className="text-xl font-semibold">{crypto.name}</h3>
        </section>
        <span className="bg-white/10 px-3 py-1 rounded-full text-sm font-semibold">{crypto.symbol}</span>
      </div>
      <div className="text-3xl font-bold">
        {loading ? (
          <span className="text-gray-400 text-base">Cargando...</span>
        ) : price !== undefined ? (
          <section className='flex gap-2'>
            <span>${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span> USD</span>
          </section>
        ) : (
          <span className="text-red-400">N/A</span>
        )}
      </div>
    </div>
  );
};

const Icons = {
    bitcoin: <FaBitcoin size={25} className='text-yellow-500'/>,
    ethereum: <FaEthereum size={25} className='text-purple-500'/>,
    solana:<SiSolana size={25} className='text-cyan-500'/>,
}