import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy RentalPlatform
  console.log("\nDeploying RentalPlatform...");
  const RentalPlatform = await ethers.getContractFactory("RentalPlatform");
  const rentalPlatform = await RentalPlatform.deploy();
  await rentalPlatform.waitForDeployment();
  const rentalPlatformAddress = await rentalPlatform.getAddress();
  console.log("RentalPlatform deployed to:", rentalPlatformAddress);

  // Deploy LeaseManager
  console.log("\nDeploying LeaseManager...");
  const LeaseManager = await ethers.getContractFactory("LeaseManager");
  const leaseManager = await LeaseManager.deploy();
  await leaseManager.waitForDeployment();
  const leaseManagerAddress = await leaseManager.getAddress();
  console.log("LeaseManager deployed to:", leaseManagerAddress);

  // Deploy PaymentTracker
  console.log("\nDeploying PaymentTracker...");
  const PaymentTracker = await ethers.getContractFactory("PaymentTracker");
  const paymentTracker = await PaymentTracker.deploy();
  await paymentTracker.waitForDeployment();
  const paymentTrackerAddress = await paymentTracker.getAddress();
  console.log("PaymentTracker deployed to:", paymentTrackerAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("RENTAL_PLATFORM:", rentalPlatformAddress);
  console.log("LEASE_MANAGER:", leaseManagerAddress);
  console.log("PAYMENT_TRACKER:", paymentTrackerAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`RENTAL_PLATFORM_ADDRESS=${rentalPlatformAddress}`);
  console.log(`LEASE_MANAGER_ADDRESS=${leaseManagerAddress}`);
  console.log(`PAYMENT_TRACKER_ADDRESS=${paymentTrackerAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });