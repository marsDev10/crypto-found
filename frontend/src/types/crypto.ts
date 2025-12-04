// Tipos para las criptomonedas soportadas
export type CryptoId = 'bitcoin' | 'ethereum' | 'solana';

// Estructura del portafolio
export interface Portfolio {
  usdBalance: number;
  assets: {
    bitcoin: number;
    ethereum: number;
    solana: number;
  };
}

// Precios de criptomonedas desde CoinGecko
export interface CryptoPrices {
  bitcoin: { usd: number };
  ethereum: { usd: number };
  solana: { usd: number };
}

// Request para comprar
export interface BuyRequest {
  assetId: CryptoId;
  amountInUsd: number;
  currentPrice: number;
}

// Response de compra
export interface BuyResponse {
  success: boolean;
  transaction: {
    assetId: CryptoId;
    amountInUsd: number;
    cryptoAmount: number;
    currentPrice: number;
  };
  portfolio: Portfolio;
}

// Request para vender
export interface SellRequest {
  assetId: CryptoId;
  cryptoAmount: number;
  currentPrice: number;
}

// Response de venta
export interface SellResponse {
  success: boolean;
  transaction: {
    assetId: CryptoId;
    cryptoAmount: number;
    usdAmount: number;
    currentPrice: number;
  };
  portfolio: Portfolio;
}

// Info de cada crypto para la UI
export interface CryptoInfo {
  id: CryptoId;
  name: string;
  symbol: string;
  color: string;
}

// Estado de carga
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// Respuesta de error del backend
export interface ErrorResponse {
  error: string;
  message?: string;
  available?: number;
  requested?: number;
}

// Historial de transacciones
export interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  assetId: CryptoId;
  amount: number;
  price: number;
  total: number;
  timestamp: Date;
}

// Estado de precios con metadata
export interface PricesState {
  data: CryptoPrices | null;
  loading: boolean;
  error: string | null;
  lastUpdate: Date | null;
}

// Estado del portafolio con metadata
export interface PortfolioState {
  data: Portfolio | null;
  loading: boolean;
  error: string | null;
}
