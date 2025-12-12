export const defaultSnippet = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "A2AProtocol",
      "name": "Hybrid Settlement Layer",
      "description": "A2A settlement secured by MPC key management.",
      "layer": "L2",
      "securityModel": {
          "@type": "MPCProtocol",
          "mechanism": "Threshold Signature",
          "threshold": "5-of-9"
      }
    }
  ]
}
</script>`;

export const schemaExamples = {
    "A2A: B2B Invoice Settlement": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "Corporate Invoice #9981",
        "transactionType": "B2B",
        "sender": { "@type": "Organization", "name": "Acme Corp" },
        "recipient": { "@type": "Organization", "name": "Logistics Ltd" },
        "amount": { "@type": "MonetaryAmount", "currency": "EUR", "value": "15000.00" },
        "paymentTerms": "Net30",
        "iso20022Code": "B2B_SCT_INST"
    },
    "A2A: Cross-Border Remittance": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "Global Remit",
        "corridor": "USD-INR",
        "fxProvider": { "@type": "Organization", "name": "GlobalFX" },
        "exchangeRate": "83.12",
        "compliance": ["KYC", "AML", "FATF-16"],
        "settlementSpeed": "T+1"
    },
    "A2A: Micropayment Stream": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "Content Consumption Stream",
        "frequency": "Per-Second",
        "unitAmount": "0.0001",
        "currency": "USDC",
        "protocol": "Superfluid-A2A-Extension",
        "active": true
    },
    "A2A: P2P Transfer": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "Dinner Split",
        "sender": "user:alice",
        "recipient": "user:bob",
        "memo": "Pizza night",
        "network": "RTP",
        "status": "Completed"
    },
    "A2A: Recurring Subscription": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "Monthly SaaS Fee",
        "billingPeriod": "P1M",
        "variablePricing": false,
        "authorizationReference": "MANDATE-2024-X88",
        "cancellationPolicy": "https://example.com/cancel"
    },
    "Article": {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Understanding Schema.org",
        "image": ["https://example.com/photos/1x1/photo.jpg"],
        "datePublished": "2024-01-05T08:00:00+08:00",
        "dateModified": "2024-02-05T09:20:00+08:00",
        "author": [{ "@type": "Person", "name": "Jane Doe", "url": "https://example.com/profile/janedoe" }]
    },
    "Dataset": {
        "@context": "https://schema.org",
        "@type": "Dataset",
        "name": "NCDC Storm Events Database",
        "description": "Storm Data is provided by the National Weather Service (NWS) and contain statistics on...",
        "url": "https://dataset.example.org/storm-events",
        "creator": { "@type": "Organization", "name": "National Weather Service" }
    },
    "Hybrid: A2A with MPC Auth": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "High Value Transfer",
        "amount": "1000000 USD",
        "riskLevel": "High",
        "authorization": {
            "@type": "MPCProtocol",
            "name": "Executive Signing Ceremony",
            "participants": ["CFO", "CEO", "Legal"],
            "threshold": "3-of-3",
            "timeout": "PT4H"
        }
    },
    "Hybrid: DEX Trade": {
        "@context": "https://schema.org",
        "@type": "TradeAction",
        "name": "ETH-USDC Swap",
        "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "2000",
            "priceCurrency": "USDC"
        },
        "executionProtocol": {
            "@type": "A2AProtocol",
            "network": "Layer2-Rollup",
            "settlement": "Atomic"
        },
        "custodyProtocol": {
            "@type": "MPCProtocol",
            "provider": "DecentralizedCustodyNetwork",
            "shardingAlgorithm": "ShamirSecretSharing"
        }
    },
    "Hybrid: Identity ZKP": {
        "@context": "https://schema.org",
        "@type": "A2AProtocol",
        "name": "Age Restricted Purchase",
        "kycRequirement": "Over-21",
        "verification": {
            "@type": "MPCProtocol",
            "method": "ZeroKnowledgeProof",
            "statement": "Age >= 21",
            "prover": "UserWallet",
            "verifier": "MerchantNode",
            "dataRevealed": false
        }
    },
    "Hybrid: MPC-Managed Treasury": {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "DAO Treasury",
        "holding": {
            "@type": "A2AProtocol",
            "assetType": "Stablecoin",
            "balance": "5000000"
        },
        "governance": {
            "@type": "MPCProtocol",
            "votingMechanism": "Weighted-MPC",
            "proposalLifecycle": "OnChain-Execution"
        }
    },
    "Hybrid: Supply Chain Finance": {
        "@context": "https://schema.org",
        "@type": "SupplyChain",
        "tracking": "RealTime",
        "paymentTrigger": {
            "@type": "A2AProtocol",
            "condition": "DeliveryConfirmed",
            "amount": "100%"
        },
        "auditLog": {
            "@type": "MPCProtocol",
            "accessControl": "Multi-Stakeholder",
            "integrity": "Merkle-MPC-Root"
        }
    },
    "Event": {
        "@context": "https://schema.org",
        "@type": "Event",
        "name": "Janelle Monae Concert",
        "startDate": "2024-07-21T19:00",
        "location": {
            "@type": "Place",
            "name": "Snickerpark Stadium",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "100 West Snickerpark Dr",
                "addressLocality": "Snickerpark",
                "postalCode": "19019",
                "addressRegion": "PA",
                "addressCountry": "US"
            }
        }
    },
    "JobPosting": {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        "title": "Software Engineer",
        "datePosted": "2024-01-01",
        "description": "We are looking for a software engineer to join our team.",
        "hiringOrganization": {
            "@type": "Organization",
            "name": "Google",
            "sameAs": "http://www.google.com"
        }
    },
    "MPC: Blind Auction": {
        "@context": "https://schema.org",
        "@type": "MPCProtocol",
        "name": "Rare Art Auction",
        "phase": "Bidding",
        "encryption": "Homomorphic",
        "bidEvaluation": "Highest-Price-Wins",
        "privacy": "Bidder-Identity-Hidden",
        "revealedAt": "2024-12-31T23:59:59"
    },
    "MPC: Privacy Analytics": {
        "@context": "https://schema.org",
        "@type": "MPCProtocol",
        "name": "Hospital Data Collaboration",
        "purpose": "Cancer Research",
        "computation": "LinearRegression",
        "dataInputs": ["Hospital-A", "Hospital-B", "Hospital-C"],
        "output": "Aggregate-Model-Weights-Only",
        "compliance": "HIPAA-Safe-Harbor"
    },
    "MPC: Private Set Intersect": {
        "@context": "https://schema.org",
        "@type": "MPCProtocol",
        "name": "Ad Conversion Lift",
        "partyA": "Advertiser-Email-List",
        "partyB": "Publisher-User-List",
        "operation": "Intersection-Size",
        "outputDest": "Shared-Dashboard"
    },
    "MPC: Secure Voting": {
        "@context": "https://schema.org",
        "@type": "MPCProtocol",
        "name": "Board Election 2024",
        "voters": 12000,
        "tallyMechanism": "Mix-Net",
        "verifiability": "End-to-End",
        "receiptFree": true
    },
    "MPC: Threshold Sig": {
        "@context": "https://schema.org",
        "@type": "MPCProtocol",
        "name": "Wallet Recovery Service",
        "algorithm": "ECDSA-secp256k1",
        "threshold": "2-of-3",
        "shards": [
            { "holder": "User-Device", "type": "Hardware" },
            { "holder": "Service-Provider", "type": "CloudHSM" },
            { "holder": "Backup-Contact", "type": "ColdStorage" }
        ]
    },
    "LocalBusiness": {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Joe's Pizza",
        "image": "https://example.com/photos/joespizza.jpg",
        "telephone": "206-555-1234",
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Main St",
            "addressLocality": "Seattle",
            "addressRegion": "WA"
        }
    },
};