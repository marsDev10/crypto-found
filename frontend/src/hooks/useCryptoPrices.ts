import { useState, useEffect, useCallback } from 'react';
import type { CryptoPrices } from '../types/crypto';
import axios from 'axios';

const COINGECKO_API = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
const REFRESH_INTERVAL = 300000 // 30000 = 30 segundos ( Lo deje en 5 minutos para evitar limites de la API ya que habia excedido con el limite gratuito ) 

export const useCryptoPrices = () => {

  const [prices, setPrices] = useState<CryptoPrices | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchPrices = useCallback(async () => {
    try {
      setError(null);
      const response = await axios.get<CryptoPrices>(COINGECKO_API);

      if (response.status !== 200) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      } 
      const data: CryptoPrices = response.data;
      setPrices(data);
      setLastUpdate(new Date());
      setLoading(false);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al obtener precios');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);


  useEffect(() => {
    const interval = setInterval(fetchPrices, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchPrices]);

  return {
    prices,
    loading,
    error,
    lastUpdate,
    refetch: fetchPrices
  };
};
