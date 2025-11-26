# WEBSITE_SPEC.md - Key (Private Rental Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Key is a rental management platform with encrypted lease terms. Rental agreements and payment amounts remain private.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Key" (click → home)
- Navigation:
  - "Rentals" (click → /rentals)
  - "List Property" (click → /list-property)
  - "My Rentals" (click → /my-rentals)
  - "Payments" (click → /payments)
- "Connect Wallet" button

**Hero:**
- Title: "Private Rental Platform"
- Subtitle: "Rent properties with encrypted lease terms"
- Button "Browse Rentals" (click → /rentals)

**Features:**
- "Encrypted Lease Terms" - lease details stay private
- "Private Payments" - payment amounts encrypted
- "Secure Rentals" - rent with privacy
- "Confidential Agreements" - agreements remain private

### Page "Rentals" (/rentals)

**Rental List:**
- Cards for each rental:
  - Property Address (encrypted, shown as "***")
  - Property Type
  - Monthly Rent (encrypted, shown as "***")
  - Status (Available, Rented)
  - Button "View Details"
  - Button "Rent Property"

**Filters:**
- By Property Type
- By Rent Range (encrypted)
- By Location (encrypted search)
- Search bar

### Page "List Property" (/list-property)

**Form:**
- Field "Property Address" (text, will be encrypted)
- Field "Property Type" (dropdown)
- Field "Monthly Rent" (number, will be encrypted)
- Field "Lease Terms" (textarea, will be encrypted)
- Field "Deposit" (number, will be encrypted)
- Field "Photos" (file upload)
- Button "Encrypt & List Property"
  - On click: encrypts property and lists
  - Shows "Property listed successfully"
  - Redirects to /my-rentals

### Page "My Rentals" (/my-rentals)

**Tabs:**
- "Rented" (properties you're renting)
- "Listed" (properties you listed)
- "History" (past rentals)

**Tab "Rented":**
- List of rented properties
- Monthly rent (encrypted, button "Decrypt")
- Lease terms (encrypted, button "Decrypt")
- Next payment date
- Button "Make Payment"
- Button "View Lease"

**Tab "Listed":**
- Properties you listed
- Monthly rent (encrypted, button "Decrypt")
- Status
- Button "Edit Listing"
- Button "Remove Listing"

### Page "Payments" (/payments)

**Payment List:**
- Table of payments:
  - Columns: Property, Amount (encrypted), Date, Status, Actions
  - Button "Decrypt Amount"
  - Button "Make Payment"
- Button "Pay All" - pay all pending payments

**Make Payment:**
- Select rental
- Amount (encrypted, shown as "***")
- Payment method
- Button "Encrypt & Pay"
  - On click: encrypts payment and processes
  - Shows "Payment processed successfully"

## Common UI Elements

### Modals

**Modal "Rental Details":**
- Full rental information
- Encrypted fields shown as "***"
- Button "Rent Property"
- Button "Decrypt Rental"
- Button "Close"

**Modal "Decrypt Rental":**
- Warning: "Decrypting will reveal rental details. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Property listed successfully" (green)
- "Property rented successfully" (green)
- "Payment processed successfully" (green)
- "Rental decrypted" (info)

### Loading

- "Encrypting property..."
- "Listing property..."
- "Processing payment..."
- "Decrypting rental..."

## Navigation

- `/` - Home
- `/rentals` - Browse rentals
- `/list-property` - List property
- `/my-rentals` - My rentals
- `/payments` - Payments

## Design

- Real estate/rental theme
- Clean, professional design
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for rental encryption
- Display encrypted data as "***"
- Payment processing
- Lease management
- Decryption on authorized request

