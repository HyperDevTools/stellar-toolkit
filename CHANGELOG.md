# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Validate payment amounts before contacting Horizon. Compare balances and strict-send quotes in exact stroops, preserving differences down to 0.0000001 even for large amounts.

### Planned
- Multi-signature account support
- Path payment strict send operations
- Claimable balance helpers
- DEX trading utilities
- Fee bump transaction support

## [0.1.0] - 2026-11-03

### Added
- Initial release of Stellar Toolkit
- Account management utilities (keypair generation, balance checking)
- Payment operations (simple and path payments)
- Trustline management (add/remove trustlines)
- Asset utilities (create, format assets)
- Network utilities (automatic network detection)
- Full TypeScript support with type definitions
- Comprehensive error handling
- Jest test suite with example tests
- ESLint and Prettier configuration
- Complete documentation in README

### Core Features
- `AccountManager`: Account operations
- `PaymentManager`: Payment transactions
- `TrustlineManager`: Trustline operations
- Network abstraction for testnet/mainnet

### Developer Experience
- Simple, intuitive API
- Full type safety
- Helpful error messages
- Extensive documentation

[0.1.0]: https://github.com/HyperDevTools/stellar-toolkit/releases/tag/v0.1.0
