# AgriTrade 🌾🚜🔗
> **Next-Gen Agricultural Supply Chain on Blockchain**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Track: Transparency](https://img.shields.io/badge/Track-Transparency-green.svg)](#)
[![Status: Open Source](https://img.shields.io/badge/Status-Open%20Source-blue.svg)](#)

AgriTrade is a decentralized platform designed to bring transparency, trust, and fairness to the agricultural supply chain. By leveraging Ethereum for immutable records and IPFS for data storage, we ensure that every vegetable's journey from farm to fork is verifiable.

---

## 🌟 Key Features

### 1. **Blockchain Traceability**
- **Immutable Ledger**: Every step (Harvest → Distribute → Retail → Sale) is recorded on the Ethereum blockchain.
- **Smart Contracts**: Auto-enforced logic for ownership transfers and produce registration.

### 2. **Role-Based Dashboards**
- **Farmer**: register produce, add sustainability metrics, and generate QR codes.
- **Distributor/Retailer**: Verify incoming stock and update status.
- **Consumer**: Scan product QR codes to see the entire history.

### 3. **Advanced Analytics (Phase 3)**
- **Real-Time Insights**: A dedicated **Analytics Dashboard** (`/analytics`) with dark glassmorphism UI.
- **Data Visualization**: Custom-built SVG charts showing sales trends and AI-powered yield predictions.
- **Transaction Log**: Live monitoring of blockchain activities.

### 4. **Sustainability & Tech**
- **Green Metrics**: Track **Water Usage (L/kg)** and **Carbon Footprint** on-chain.
- **IPFS Storage**: Metadata is pinned using a backend service for decentralized storage.
- **Multilingual**: Instant toggle between **English** and **Tamil** (தமிழ்).
- **Mobile-First**: Fully responsive design for farmers in the field.

---

## � Project Structure

```bash
AgriTrade/
├── blockchain/                 # Smart Contracts & Hardhat
│   ├── contracts/
│   │   └── AgriTrade.sol      # Main logic (Solidity)
│   ├── scripts/
│   │   └── deploy.js          # Deployment script
│   ├── hardhat.config.js      # Network configuration
│   └── package.json
│
├── backend/                    # Node.js + Express API
│   ├── services/
│   │   └── ipfs.service.js    # IPFS Pinning Logic
│   ├── routes/
│   │   ├── produce.routes.js  # API for produce data
│   │   └── ipfs.routes.js     # API for file storage
│   ├── server.js              # Entry point
│   └── app.js                 # Express setup
│
└── frontend/                   # React + Vite (UI)
    ├── src/
    │   ├── artifacts/          # Compiled Contract ABIs
    │   ├── components/
    │   │   ├── Header.jsx      # Navigation & Language Switch
    │   │   ├── QRScanner.jsx   # Camera & Manual Input
    │   │   ├── TransactionTable.jsx # Analytics Table
    │   │   └── AIPredictionCard.jsx # Custom Analytics Chart
    │   ├── pages/
    │   │   ├── Home.jsx        # Landing Page
    │   │   ├── FarmerDashboard.jsx
    │   │   ├── AnalyticsDashboard.jsx # Phase 3 Dashboard
    │   │   └── ConsumerView.jsx # Traceability Timeline
    │   ├── services/
    │   │   ├── blockchain.js   # Ethers.js integration
    │   │   └── i18n.js         # Translation logic
    │   ├── i18n/               # Translation JSONs (en, local)
    │   └── index.css           # Dark Theme & Glassmorphism
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MetaMask Browser Extension

### 1. Start the Local Blockchain
```bash
cd blockchain
npm install
npx hardhat node
```
*Keep this terminal running. It simulates Ethereum.*

### 2. Deploy the Smart Contract
Open a new terminal:
```bash
cd blockchain
# Deploy to local network
npx hardhat run scripts/deploy.js --network localhost
```
*Copy the contract address if needed (it auto-saves to frontend config).*

### 3. Start the Backend Server
```bash
cd backend
npm install
node server.js
```
*Server runs on port 3000.*

### 4. Start the Frontend Application
```bash
cd frontend
npm install
npm run dev
```
*Open [http://localhost:5173](http://localhost:5173) to view the app.*

---

## 🛠️ Tech Stack

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | React, Vite | Fast, modern UI with Hooks |
| **Styling** | Plain CSS | Custom "Medium Dark" Glassmorphism Theme |
| **Blockchain** | Hardhat, Ethers.js | Local Ethereum dev environment |
| **Smart Contract**| Solidity | Version 0.8.19 |
| **Backend** | Node.js, Express | API layer for IPFS and Logic |
| **Storage** | IPFS (Mocked/Simulated) | Decentralized file storage |

---

---

## 🤝 Contributing
Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Check [CONTRIBUTING.md](CONTRIBUTING.md) for more details.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---

## 👥 Team & Submission
**Project**: AgriTrade  
**Track**: Creating a Transparent Supply Chain  
**Status**: Completed (Phase 3) ✅

---
*Built with ❤️ for a separate future.*
