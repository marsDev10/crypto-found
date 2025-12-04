import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Estado en memoria - Portafolio del usuario
let portfolio = {
  usdBalance: 10000, // Saldo inicial en USD
  assets: {
    bitcoin: 0,
    ethereum: 0,
    solana: 0
  }
};

// GET /portfolio - Obtener el portafolio actual
app.get('/portfolio', (req, res) => {
  res.json(portfolio);
});

// POST /buy - Comprar criptomonedas
app.post('/buy', (req, res) => {
  const { assetId, amountInUsd, currentPrice } = req.body;

  if (!assetId || !amountInUsd || !currentPrice) {
    return res.status(400).json({ 
      error: 'Faltan parámetros requeridos: assetId, amountInUsd, currentPrice' 
    });
  }

  if (!portfolio.assets.hasOwnProperty(assetId)) {
    return res.status(400).json({ 
      error: 'Criptomoneda no soportada. Use: bitcoin, ethereum o solana' 
    });
  }

  if (amountInUsd <= 0) {
    return res.status(400).json({ 
      error: 'El monto debe ser mayor a 0' 
    });
  }

  if (portfolio.usdBalance < amountInUsd) {
    return res.status(400).json({ 
      error: 'Saldo insuficiente',
      available: portfolio.usdBalance,
      requested: amountInUsd
    });
  }

  // Calcular cantidad de crypto a recibir
  const cryptoAmount = amountInUsd / currentPrice;

  // Actualizar el portafolio
  portfolio.usdBalance -= amountInUsd;
  portfolio.assets[assetId] += cryptoAmount;

  res.json({
    success: true,
    transaction: {
      assetId,
      amountInUsd,
      cryptoAmount,
      currentPrice
    },
    portfolio
  });
});

// POST /reset - Reiniciar portafolio ( Agregue la siguiente ruta para facilitar las pruebas )
app.post('/reset', (req, res) => {
  portfolio = {
    usdBalance: 10000,
    assets: {
      bitcoin: 0,
      ethereum: 0,
      solana: 0
    }
  };
  res.json({ message: 'Portafolio reiniciado', portfolio });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Crypto-Fund Manager corriendo en http://localhost:${PORT}`);
  console.log(`📊 Portfolio inicial: $${portfolio.usdBalance} USD`);
});
