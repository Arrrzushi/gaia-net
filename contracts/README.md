# GaiaNet Smart Contracts

Solidity smart contracts for logging environmental data on Polygon blockchain.

## 📋 Overview

The `DataLogger` contract provides an immutable audit trail for GaiaNet environmental data readings. Each node can log a hash of its data readings on-chain, ensuring data integrity and timestamping.

## 🔧 Setup

### Install Dependencies

```bash
npm install
```

### Configure Environment

```bash
cp .env.example .env
# Edit .env with your private key and API keys
```

### Get Testnet MATIC

For Mumbai testnet deployment:
1. Visit [Polygon Faucet](https://faucet.polygon.technology/)
2. Enter your wallet address
3. Get free testnet MATIC

## 🚀 Deployment

### Deploy to Mumbai Testnet

```bash
npm run compile
npm run deploy:mumbai
```

### Deploy to Local Network

```bash
# Terminal 1: Start local node
npx hardhat node

# Terminal 2: Deploy
npm run deploy:localhost
```

### Deploy to Polygon Mainnet

```bash
npm run deploy --network polygon
```

## 📝 Contract Details

### DataLogger.sol

**Functions:**

- `logData(nodeId, dataHash)` - Log a new data reading
- `getRecord(recordId)` - Get a specific record
- `getNodeRecordIds(nodeId)` - Get all record IDs for a node
- `getNodeRecordCount(nodeId)` - Get record count for a node
- `getRecentRecords(count)` - Get recent N records
- `getStats()` - Get contract statistics

**Events:**

- `DataLogged` - Emitted when data is logged

**Data Structure:**

```solidity
struct DataRecord {
    string nodeId;
    string dataHash;
    uint256 timestamp;
    uint256 blockNumber;
}
```

## 🧪 Testing

```bash
npm run test
```

## 🔍 Verification

After deployment to testnet/mainnet:

```bash
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>
```

## 💡 Integration with Nodes

After deploying, configure your nodes:

```env
BLOCKCHAIN_ENABLED=true
CONTRACT_ADDRESS=0xYourContractAddress
PRIVATE_KEY=0xYourPrivateKey
RPC_URL=https://rpc-mumbai.maticvigil.com
```

## 📊 Gas Costs

Approximate gas costs on Polygon:

- Deploy contract: ~1.5M gas
- Log data: ~150K gas per record
- Read data: Free (view functions)

With MATIC at $0.50 and gas at 30 Gwei:
- Deploy: ~$0.02
- Log data: ~$0.002 per record

## 🔐 Security

- Contract is minimal and gas-optimized
- No funds are held in contract
- Owner can only transfer ownership
- Data is append-only (immutable)
- Use at your own risk for production

## 📄 ABI

After compilation, find ABI at:
```
artifacts/DataLogger.sol/DataLogger.json
```

## 🌐 Networks

### Mumbai Testnet
- Chain ID: 80001
- RPC: https://rpc-mumbai.maticvigil.com
- Explorer: https://mumbai.polygonscan.com/

### Polygon Mainnet
- Chain ID: 137
- RPC: https://polygon-rpc.com
- Explorer: https://polygonscan.com/

## 🛠️ Development

### Contract Structure
```
contracts/
├── DataLogger.sol      # Main contract
├── hardhat.config.js   # Hardhat configuration
├── scripts/
│   └── deploy.js      # Deployment script
├── test/              # Tests (optional)
└── package.json       # Dependencies
```

### Adding Features

To extend the contract:
1. Edit `DataLogger.sol`
2. Run `npm run compile`
3. Test locally with `npx hardhat node`
4. Deploy to testnet for testing

## 📚 Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Polygon Documentation](https://docs.polygon.technology/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Solidity Documentation](https://docs.soliditylang.org/)

## ⚠️ Important Notes

- **Never commit private keys** to version control
- Test thoroughly on testnet before mainnet deployment
- Consider implementing rate limiting for production
- Monitor gas costs and optimize if needed
- Implement access control for production use

## 📝 License

MIT License

