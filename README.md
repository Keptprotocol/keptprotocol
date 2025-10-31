# Kept Protocol

A secure DeFi protocol for individual users, focusing on wallet integration and user interface.

## Features

- Multi-wallet support (MetaMask, WalletConnect, Coinbase Wallet, Rainbow)
- Light/Dark theme support
- Responsive design
- TypeScript support
- Modern development tools (ESLint, Prettier)
- Tailwind CSS for styling

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm 9.x or later

### Installation

1. Clone the repository and install dependencies:
```bash
git clone <repository-url>
cd kept
npm install
```

2. Copy the environment variables:
```bash
cp .env.example .env.local
```

3. Update the environment variables in `.env.local` with your own values:
- `NEXT_PUBLIC_ALCHEMY_KEY`: Your Alchemy API key
- `NEXT_PUBLIC_INFURA_KEY`: Your Infura API key
- `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID`: Your WalletConnect project ID

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build and Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # React components
│   ├── common/         # Shared/UI components
│   └── wallet/         # Wallet-related components
├── config/             # Configuration files
├── hooks/              # Custom React hooks
├── lib/               # Utility functions
├── styles/            # Global styles and theme
└── types/             # TypeScript type definitions
```

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - JavaScript with syntax for types
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [ESLint](https://eslint.org/) - JavaScript linter
- [Prettier](https://prettier.io/) - Code formatter

## Development Tools

The project uses several development tools to ensure code quality:

- ESLint for code linting
- Prettier for code formatting
- TypeScript for type checking
- Tailwind CSS for styling
- Class Variance Authority for component variants

## License

MIT
