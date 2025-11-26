// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract RentalPlatform is ZamaEthereumConfig {
    using FHE for euint32;
    struct Listing {
        address landlord;
        bytes32 propertyHash;
        euint32 price;
        bool available;
    }

    mapping(uint256 => Listing) public listings;
    uint256 public listingCounter;

    event ListingCreated(uint256 indexed listingId, address indexed landlord);
    event BookingMade(uint256 indexed listingId, address indexed tenant);
    event RentalCompleted(uint256 indexed listingId);

    function createListing(
        bytes32 propertyHash,
        euint32 encryptedPrice
    ) external returns (uint256 listingId) {
        listingId = listingCounter++;
        listings[listingId] = Listing({
            landlord: msg.sender,
            propertyHash: propertyHash,
            price: encryptedPrice,
            available: true
        });
        emit ListingCreated(listingId, msg.sender);
    }

    function bookListing(uint256 listingId) external {
        Listing storage listing = listings[listingId];
        require(listing.available, "Not available");
        require(listing.landlord != msg.sender, "Cannot book own listing");
        
        listing.available = false;
        emit BookingMade(listingId, msg.sender);
    }

    function completeRental(uint256 listingId) external {
        Listing storage listing = listings[listingId];
        require(listing.landlord == msg.sender, "Not landlord");
        emit RentalCompleted(listingId);
    }
}


