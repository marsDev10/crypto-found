# Crypto-Fund Manager 🚀

Dashboard de inversión en tiempo real con React + TypeScript y Node.js

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: Node.js + Express
- **API Externa**: CoinGecko API (gratuita, sin API key)
- **Base de Datos**: Array en memoria (simulando persistencia)

## 📁 Estructura del Proyecto

```
crypto-found/
├── backend/
│   ├── index.js          # Servidor Express con endpoints
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/   # Componentes React
    |   |   ├── LoadingSkeleton.tsx
    │   │   ├── PriceCard.tsx
    │   │   ├── PortfolioSummary.tsx
    │   │   └── BuyForm.tsx
    │   ├── hooks/        # Custom Hooks
    │   │   ├── useCryptoPrices.ts
    │   │   └── usePortfolio.ts
    │   ├── types/        # TypeScript types
    │   │   └── crypto.ts
    │   ├── App.tsx       # Componente principal
    │   └── main.tsx
    └── package.json
```

## 🚀 Instalación y Configuración

### Backend

1. Navegar a la carpeta backend:
```powershell
cd backend
```

2. Instalar dependencias:
```powershell
npm i
```

3. Iniciar el servidor:
```powershell
npm run dev
```

El servidor correrá en `http://localhost:3000`

### Frontend

1. Navegar a la carpeta frontend:
```powershell
cd frontend
```

2. Instalar dependencias:
```powershell
npm i
```

3. Iniciar el servidor de desarrollo:
```powershell
npm run dev
```

El frontend correrá en `http://localhost:5173`

## 📡 API Endpoints

### Backend

#### `GET /portfolio`
Obtiene el portafolio actual del usuario.

**Response:**
```json
{
  "usdBalance": 10000,
  "assets": {
    "bitcoin": 0,
    "ethereum": 0,
    "solana": 0
  }
}
```

#### `POST /buy`
Compra criptomonedas.

**Request Body:**
```json
{
  "assetId": "bitcoin",
  "amountInUsd": 500,
  "currentPrice": 50000
}
```

**Response:**
```json
{
  "success": true,
  "transaction": {
    "assetId": "bitcoin",
    "amountInUsd": 500,
    "cryptoAmount": 0.01,
    "currentPrice": 50000
  },
  "portfolio": { ... }
}
```

#### `POST /reset`
Reinicia el portafolio a valores iniciales.

### API Externa (CoinGecko)

```
GET https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd
```

## 🎯 Funcionalidades Principales

### 1. Precios en Tiempo Real
- Polling automático cada 30 segundos **( Lo deje en 5 min ya que excedia el limite pero de igual forma de puede cambiar en custom hook useCryptoPrices y la variable es **REFRESH_INTERVAL**)**
- Botón manual de actualización
- Visualización con colores distintivos por crypto

### 2. Gestión de Portafolio
- Saldo USD disponible
- Cantidad de cada criptomoneda
- Valor total calculado en tiempo real
- Profit/Loss desde inversión inicial

### 3. Módulo de Compra
- Selector de criptomoneda
- Input de monto en USD
- Estimación de cantidad a recibir
- Validaciones de saldo
- Feedback visual de transacciones

## 🧩 Hooks Personalizados

### `useCryptoPrices`
Gestiona la obtención de precios desde CoinGecko.

**Returns:**
- `prices`: Precios actuales
- `loading`: Estado de carga
- `error`: Errores
- `lastUpdate`: Fecha última actualización
- `refetch()`: Función para actualizar manualmente

### `usePortfolio`
Gestiona el estado del portafolio con el backend.

**Returns:**
- `portfolio`: Datos del portafolio
- `loading`: Estado de carga
- `error`: Errores
- `buyAsset()`: Función para comprar
- `resetPortfolio()`: Función para reiniciar
- `refetch()`: Función para actualizar
