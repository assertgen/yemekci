# Yemekçi - Restaurant Management System

Modern, tablet-based restaurant management system with online ordering, PWA mobile app, and comprehensive business features.

## Project Structure

```
yemekci/
├── backend/          # NestJS REST API + WebSocket server
├── frontend/         # React web application + PWA
├── shared/           # Shared types, constants, and utilities
├── docs/             # Documentation and design files
└── docker-compose.yml
```

## Technology Stack

### Backend
- **Framework:** NestJS (Node.js + TypeScript)
- **Database:** PostgreSQL
- **Cache:** Redis
- **Real-time:** Socket.io
- **Authentication:** JWT + Passport

### Frontend
- **Framework:** React 18 + TypeScript
- **State Management:** Redux Toolkit + RTK Query
- **UI Library:** Material-UI (MUI)
- **PWA:** Workbox + Service Workers
- **Build Tool:** Vite

### Mobile Apps (Future)
- **Framework:** React Native + Expo
- **Platforms:** Android + iOS

## Features

### Phase 1 (Current) - Online Ordering
- [x] Project structure
- [ ] Online ordering website
- [ ] PWA mobile application
- [ ] Push notifications
- [ ] Product management
- [ ] Customer CRM
- [ ] Loyalty program (10+1 free)
- [ ] Payment integration

### Phase 2 - Internal Operations
- [ ] Table management with layout
- [ ] Waiter tablet/PDA app
- [ ] Kitchen display
- [ ] QR menu ordering
- [ ] Self-service kiosk

### Phase 3 - Advanced Features
- [ ] Courier app and tracking
- [ ] Performance metrics
- [ ] Automatic stock ordering
- [ ] Happy hour system
- [ ] Menu bundles/promotions
- [ ] Split bill (German style)
- [ ] Detailed reporting

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Installation

```bash
# Install dependencies
npm install

# Setup backend
cd backend
npm install
cp .env.example .env

# Setup frontend
cd ../frontend
npm install
cp .env.example .env

# Start with Docker
cd ..
docker-compose up -d
```

### Development

```bash
# Start backend dev server
npm run dev:backend

# Start frontend dev server
npm run dev:frontend

# Start both
npm run dev
```

## Environment Variables

See `.env.example` files in backend and frontend directories.

## Documentation

- [API Documentation](./docs/api.md)
- [Database Schema](./docs/database.md)
- [Architecture](./docs/architecture.md)
- [Deployment](./docs/deployment.md)

## License

Proprietary - All rights reserved
