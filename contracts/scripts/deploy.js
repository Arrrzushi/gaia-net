/**
 * Deployment script for DataLogger smart contract
 * 
 * Usage:
 *   npx hardhat run scripts/deploy.js --network mumbai
 *   npx hardhat run scripts/deploy.js --network localhost
 */

const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying DataLogger contract...\n");

  // Get the deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying with account:", deployer.address);
  
  // Get account balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(balance), "MATIC\n");

  // Get the contract factory
  const DataLogger = await hre.ethers.getContractFactory("DataLogger");
  
  // Deploy the contract
  console.log("⏳ Deploying contract...");
  const dataLogger = await DataLogger.deploy();
  
  // Wait for deployment
  await dataLogger.waitForDeployment();
  
  const contractAddress = await dataLogger.getAddress();
  console.log("✅ DataLogger deployed to:", contractAddress);
  
  // Log deployment details
  console.log("\n" + "=".repeat(60));
  console.log("📋 Deployment Summary");
  console.log("=".repeat(60));
  console.log("Contract Address:", contractAddress);
  console.log("Deployer Address:", deployer.address);
  console.log("Network:", hre.network.name);
  console.log("Chain ID:", hre.network.config.chainId);
  console.log("=".repeat(60));
  
  // Save deployment info to file
  const fs = require("fs");
  const deploymentInfo = {
    contractAddress: contractAddress,
    deployerAddress: deployer.address,
    network: hre.network.name,
    chainId: hre.network.config.chainId,
    timestamp: new Date().toISOString(),
    contractName: "DataLogger"
  };
  
  fs.writeFileSync(
    "deployment.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\n✅ Deployment info saved to deployment.json");
  
  // Test the contract
  console.log("\n🧪 Testing contract...");
  const testNodeId = "test_node_1";
  const testDataHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
  
  console.log("Logging test data...");
  const tx = await dataLogger.logData(testNodeId, testDataHash);
  await tx.wait();
  
  const totalRecords = await dataLogger.totalRecords();
  console.log("✅ Test successful! Total records:", totalRecords.toString());
  
  // Instructions for verification
  if (hre.network.name !== "localhost" && hre.network.name !== "hardhat") {
    console.log("\n" + "=".repeat(60));
    console.log("🔍 To verify the contract on Polygonscan:");
    console.log("=".repeat(60));
    console.log(`npx hardhat verify --network ${hre.network.name} ${contractAddress}`);
    console.log("=".repeat(60));
  }
  
  // Instructions for nodes
  console.log("\n" + "=".repeat(60));
  console.log("📝 Node Configuration:");
  console.log("=".repeat(60));
  console.log("Add these to your node .env file:");
  console.log(`BLOCKCHAIN_ENABLED=true`);
  console.log(`CONTRACT_ADDRESS=${contractAddress}`);
  console.log(`PRIVATE_KEY=your_private_key_here`);
  console.log(`RPC_URL=https://rpc-mumbai.maticvigil.com`);
  console.log("=".repeat(60));
  
  console.log("\n✨ Deployment complete!\n");
}

// Run the deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error during deployment:");
    console.error(error);
    process.exit(1);
  });

