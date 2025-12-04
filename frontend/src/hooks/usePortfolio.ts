import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import type { Portfolio, BuyRequest, BuyResponse } from '../types/crypto';

const API_URL = 'http://localhost:3000';

export const usePortfolio = () => {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPortfolio = useCallback(async () => {
    try {
      setError(null);
      const response = await axios.get<Portfolio>(`${API_URL}/portfolio`);
      setPortfolio(response.data);
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al obtener portafolio');
      setLoading(false);
    }
  }, []);

  const buyAsset = async (request: BuyRequest): Promise<BuyResponse> => {
    try {
      setError(null);
      const response = await axios.post<BuyResponse>(`${API_URL}/buy`, request);
      setPortfolio(response.data.portfolio);
      return response.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        const errorMsg = err.response.data.error || 'Error al comprar';
        setError(errorMsg);
        throw new Error(errorMsg);
      }
      throw err;
    }
  };

  const resetPortfolio = async () => {
    try {
      setError(null);
      const response = await axios.post<{ portfolio: Portfolio }>(`${API_URL}/reset`);
      setPortfolio(response.data.portfolio);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al reiniciar portafolio');
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  return {
    portfolio,
    loading,
    error,
    buyAsset,
    resetPortfolio,
    refetch: fetchPortfolio
  };
};
