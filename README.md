# PrivateRental

Rental system with confidential prices and conditions. Landlords and tenants interact privately.

## Description

PrivateRental enables rental listings where prices and conditions remain encrypted until contract signing.

## Features

- Encrypted rental listings
- Private price and condition negotiations
- Confidential contract processing
- Encrypted rental payments
- Private reviews and ratings
- Public decryption for contract signing

## Setup

```bash
npm install
npm run compile
npm run deploy
```

## Structure

```
PrivateRental/
├── rental/
│   ├── RentalPlatform.sol
│   ├── ListingManager.sol
│   └── PaymentProcessor.sol
├── deploy/
├── test/
└── ui/
```

## Contracts

- **RentalPlatform** - Main rental platform
- **ListingManager** - Encrypted listing management
- **PaymentProcessor** - Private payments

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

MIT


