# Atom Sepolia Paymaster Lab

Public lab repo for Oracle School blockchain work.

- L1: Ethereum Sepolia testnet
- Pool: `0x644Da211BB604B58666b8a9a2419E4F3F2aceC0A`
- Topic: ERC-4337 Paymaster / Account Abstraction
- Image registry: GitHub Container Registry (`ghcr.io`)

## Quick start

```bash
npm run check:pool
```

## Docker

```bash
docker build -t ghcr.io/thebuilderofmoebius9/atom-sepolia-paymaster-lab:latest .
docker run --rm ghcr.io/thebuilderofmoebius9/atom-sepolia-paymaster-lab:latest
```

## Notes

This repo starts with read-only Sepolia/RPC checks. Paymaster contracts and deployment scripts will be added after the shared server account is ready.
