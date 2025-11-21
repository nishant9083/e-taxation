# ETaxation - Blockchain-Based Tax Management System

A decentralized tax filing and payment platform built on Ethereum blockchain, providing transparent, secure, and immutable tax management for taxpayers and administrators.

## 🌟 Overview

ETaxation is a modern decentralized application (dApp) that revolutionizes traditional tax systems by leveraging blockchain technology. The platform enables taxpayers to register, file tax returns with document verification via IPFS, make payments, and allows administrators to review and approve submissions on-chain.

## ✨ Key Features

### For Taxpayers
- **Wallet Integration** - Secure wallet connection via MetaMask or compatible Web3 wallets
- **User Registration** - Register as a taxpayer with name and PAN number validation
- **Tax Filing** - Submit annual tax returns with income, deductions, and supporting documents
- **Document Storage** - Upload tax documents to IPFS for decentralized, tamper-proof storage
- **Tax Payments** - Pay taxes directly in ETH with blockchain verification
- **Transaction History** - Immutable record of all filings and payments

### For Administrators
- **Review System** - Approve or reject tax filings with reason tracking
- **Blockchain Verification** - All actions recorded on-chain for transparency
- **Taxpayer Management** - Access to taxpayer information by address

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS 4
- **Blockchain**: Ethereum (ethers.js v6)
- **Storage**: IPFS (via Axios)
- **Development**: ESLint, PostCSS, Autoprefixer

## 📋 Prerequisites

Before running this application, ensure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- MetaMask or compatible Web3 wallet browser extension
- Access to an Ethereum network (testnet or mainnet)

## 🚀 Getting Started

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd e-tax
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure the smart contract**

Update the contract address in `src/config.js`:
```javascript
export const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS";
```

Ensure your smart contract ABI is placed in `src/abi/ETaxation.json`.

### Development

Start the development server with hot module replacement:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Code Quality

Run ESLint for code quality checks:
```bash
npm run lint
```

## 📁 Project Structure

```
e-tax/
├── src/
│   ├── components/
│   │   ├── AdminPanel.jsx      # Admin approval/rejection interface
│   │   ├── ConnectWallet.jsx   # Web3 wallet connection
│   │   ├── FileTax.jsx         # Tax filing form
│   │   ├── PayTax.jsx          # Tax payment interface
│   │   ├── Register.jsx        # Taxpayer registration
│   │   └── UploadIPFS.jsx      # IPFS document upload
│   ├── abi/
│   │   └── ETaxation.json      # Smart contract ABI
│   ├── App.jsx                 # Main application component
│   ├── config.js               # Contract configuration
│   └── main.jsx                # Application entry point
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
└── README.md                   # Project documentation
```

## 🎯 Usage Guide

### 1. Connect Wallet
- Click "Connect Wallet" to authenticate with MetaMask
- Approve the connection request in your wallet
- Your address will display in the header

### 2. Register as Taxpayer
- Navigate to the "Register" tab
- Enter your full name
- Provide your PAN number (format: ABCDE1234F)
- Submit the registration transaction

### 3. File Tax Return
- Go to the "File Tax" tab
- Enter tax year (e.g., 2024)
- Input annual income amount
- Add deductions
- Upload supporting documents to IPFS
- Submit the filing transaction

### 4. Pay Tax
- Select the "Pay Tax" tab
- Enter the tax year
- Specify payment amount in ETH
- Confirm the payment transaction

### 5. Admin Functions (Authorized Only)
- Access the "Admin" tab
- Enter taxpayer address
- Specify filing year
- Approve or reject with optional reason

## 🔐 Smart Contract Integration

The application interacts with an Ethereum smart contract with the following key functions:

```solidity
// Register taxpayer
registerTaxpayer(string name, string panNumber)

// File tax return
fileTaxReturn(uint year, uint income, uint deductions, string docHash)

// Pay tax
payTax(uint year) payable

// Admin: Approve filing
approveTaxFiling(address user, uint year)

// Admin: Reject filing
rejectTaxFiling(address user, uint year, string reason)
```

## 🌐 Network Configuration

The application is currently configured to work with:
- **Contract Address**: `0x1606D73e1fFfC0cF63B357d5Dc6D75Da0F00BCFD`
- **Network**: Configure your wallet to the appropriate network

To use on a different network, update the contract address in `src/config.js`.

## 🔧 Configuration

### Environment Variables

Create a `.env` file for environment-specific configuration:
```env
VITE_CONTRACT_ADDRESS=your_contract_address
VITE_IPFS_GATEWAY=your_ipfs_gateway
```

### Wallet Setup

1. Install MetaMask browser extension
2. Create or import a wallet
3. Add the appropriate network (if using testnet)
4. Ensure you have sufficient ETH for gas fees

## 🐛 Troubleshooting

### Common Issues

**Wallet connection fails**
- Ensure MetaMask is installed and unlocked
- Check that you're on the correct network
- Refresh the page and try again

**Transaction fails**
- Verify you have sufficient ETH for gas fees
- Check contract address is correct
- Ensure your wallet is connected

**IPFS upload issues**
- Verify IPFS gateway is accessible
- Check file size limits
- Ensure stable internet connection

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Resources

- [Ethereum Documentation](https://ethereum.org/developers)
- [ethers.js Documentation](https://docs.ethers.org/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [IPFS Documentation](https://docs.ipfs.tech/)

## 📞 Support

For issues, questions, or contributions, please open an issue in the GitHub repository.

---

Built with ❤️ using React, Ethereum, and IPFS
