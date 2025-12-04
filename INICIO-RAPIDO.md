# 🚀 Guía Rápida de Inicio

## Paso 1: Iniciar el Backend
Abre una terminal PowerShell y ejecuta:
```powershell
cd backend
npm run dev
```
✅ Verás: "🚀 Servidor Crypto-Fund Manager corriendo en http://localhost:3000"
---
## Paso 2: Iniciar el Frontend
Abre **OTRA** terminal PowerShell (nueva ventana/pestaña) y ejecuta:
```powershell
cd frontend
npm run dev
```
✅ El frontend estará disponible en: http://localhost:5173
  ---

## Paso 3: Abrir la Aplicación
1. Abre tu navegador
2. Ve a: **http://localhost:5173**
3. ¡Listo! Deberías ver el dashboard de Crypto-Fund Manager
---

## 🎯 Funcionalidades Disponibles

### Dashboard Principal
- Ver precios de BTC, ETH y SOL en tiempo real
- Valor total del portafolio actualizado automáticamente
- Desglose de efectivo USD vs valor en criptomonedas

### Comprar Criptomonedas

1. Selecciona la criptomoneda (Bitcoin, Ethereum o Solana)
2. Ingresa el monto en USD que quieres invertir
3. Haz clic en "🚀 Invertir"
4. Verás tu portafolio actualizado instantáneamente

  

### Controles
-  **🔄 Actualizar Precios**: Obtiene los precios más recientes de CoinGecko
-  **♻️ Reiniciar Portafolio**: Vuelve al estado inicial ($10,000 USD, 0 criptos)
---
## 📊 Estado Inicial
Al comenzar, tienes:
-  **$10,000 USD** de saldo disponible
-  **0 BTC, 0 ETH, 0 SOL** de criptomonedas
---
## 🔍 Verificar que Todo Funciona
### Probar el Backend
En tu navegador, abre: http://localhost:3000/portfolio
Deberías ver:
```json
{
"usdBalance":  10000,
"assets": {
"bitcoin":  0,
"ethereum":  0,
"solana":  0
}
}
```
### Probar una Compra

1. En el dashboard, selecciona "Bitcoin"
2. Ingresa "1000" en el monto USD
3. Haz clic en "🚀 Invertir"
4. Verás un mensaje de éxito con la cantidad de BTC comprada
---

## 📝 Comandos Útiles
### Backend
```powershell
npm run dev # Modo desarrollo con nodemon (auto-reload)
```
### Frontend
```powershell
npm run dev # Servidor de desarrollo
```
---
## 🎓 Estructura del Código
### Backend (`backend/index.js`)

-  `GET /portfolio` - Obtener estado actual
-  `POST /buy` - Comprar criptomonedas
-  `POST /reset` - Reiniciar portafolio
- 
### Frontend

-  **Hooks**: `useCryptoPrices`, `usePortfolio`
-  **Componentes**: `PriceCard`, `PortfolioSummary`, `BuyForm`
-  **Types**: Definiciones TypeScript en `types/crypto.ts`
---