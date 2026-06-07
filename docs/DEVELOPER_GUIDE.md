# Brain Tracker — Developer Guide

Complete setup and development guide for engineers.

## Table of Contents
1. Environment Setup
2. Local Development
3. Project Structure
4. Development Workflow
5. Testing
6. Debugging
7. Mobile App Development
8. API Development
9. Database Management
10. Performance Optimization

---

## 1. Environment Setup

### Prerequisites
- Node.js 18.x or later
- npm or yarn (we use npm)
- Git
- Firebase CLI (for auth/backend)
- Docker (optional, for local Postgres)

### Repository Setup

```bash
# Clone repository
git clone https://github.com/victor-ia/brain-tracker.git
cd brain-tracker

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Fill in .env.local (see below)
```

### .env.local Configuration

```env
# Firebase (required)
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Development
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000

# Optional: Debug flags
DEBUG=victor-ia:*
LOG_LEVEL=debug

# Rate limiting (optional)
REDIS_URL=redis://localhost:6379 (for local caching)
```

### Local Database (Optional)

```bash
# Start Postgres in Docker
docker run -d \
  --name brain-tracker-db \
  -e POSTGRES_USER=dev \
  -e POSTGRES_PASSWORD=dev \
  -e POSTGRES_DB=brain_tracker \
  -p 5432:5432 \
  postgres:15

# Export connection string to .env.local
# DATABASE_URL=postgresql://dev:dev@localhost:5432/brain_tracker
```

---

## 2. Local Development

### Start Dev Server

```bash
# Terminal 1: Web app
npm run dev
# → http://localhost:3000

# Terminal 2 (optional): Tailwind watch
npm run tailwind:watch

# Terminal 3 (optional): TypeScript watch
npm run type-check:watch
```

### Hot Reload
- **React components:** Instant (Fast Refresh)
- **API routes:** Auto-restart
- **CSS:** Instant
- **Environment variables:** Requires restart

### Dev Server Features
- Next.js dev server on `:3000`
- API routes available at `/api/*`
- Static files in `/public`
- Database auto-migrations (if configured)

### Stopping Dev Server
```bash
# Terminal: Ctrl+C
# Clears any lingering processes
npm run dev:clean
```

---

## 3. Project Structure

```
brain-tracker/
├── src/
│   ├── app/                          # Next.js app router
│   │   ├── (auth)/                   # Auth pages (login, signup)
│   │   ├── (dashboard)/              # Dashboard layout
│   │   │   ├── dashboard/            # Main dashboard
│   │   │   ├── projects/             # Projects page
│   │   │   ├── chats/                # Chats page
│   │   │   ├── insights/             # Insights page
│   │   │   ├── analytics/            # Analytics page
│   │   │   └── settings/             # Settings page
│   │   └── api/                      # API routes
│   │       ├── v2/
│   │       │   ├── projects/         # Project endpoints
│   │       │   ├── chats/            # Chat endpoints
│   │       │   ├── analytics/        # Analytics endpoints
│   │       │   └── health            # Health check
│   │       └── middleware/           # Auth middleware
│   ├── components/
│   │   ├── ui/                       # Basic UI (button, card, input)
│   │   ├── layout/                   # Layout components
│   │   ├── dashboard/                # Dashboard-specific
│   │   ├── projects/                 # Project components
│   │   ├── chats/                    # Chat components
│   │   └── analytics/                # Analytics components
│   ├── lib/
│   │   ├── api.ts                    # API client
│   │   ├── auth.ts                   # Firebase auth
│   │   ├── db.ts                     # Database client
│   │   ├── utils.ts                  # Utilities
│   │   └── constants.ts              # Constants
│   ├── hooks/
│   │   ├── useAuth.ts                # Auth hook
│   │   ├── useProjects.ts            # Projects hook
│   │   ├── useChats.ts               # Chats hook
│   │   └── useAnalytics.ts           # Analytics hook
│   ├── styles/
│   │   ├── globals.css               # Global styles
│   │   └── variables.css             # CSS variables
│   └── types/
│       ├── index.ts                  # Shared types
│       ├── api.ts                    # API types
│       ├── models.ts                 # DB models
│       └── enums.ts                  # Enums
├── public/
│   ├── images/
│   ├── icons/
│   └── favicons/
├── tests/
│   ├── unit/                         # Unit tests
│   ├── integration/                  # Integration tests
│   └── e2e/                          # End-to-end tests
├── .github/
│   ├── workflows/
│   │   ├── test.yml                  # Test CI
│   │   ├── deploy.yml                # Deploy CI
│   │   └── lint.yml                  # Lint CI
│   └── PULL_REQUEST_TEMPLATE.md
├── .env.example                      # Env vars template
├── next.config.js                    # Next.js config
├── tailwind.config.ts                # Tailwind config
├── tsconfig.json                     # TypeScript config
├── jest.config.js                    # Jest config
└── package.json
```

---

## 4. Development Workflow

### Creating a New Feature

```bash
# 1. Create feature branch
git checkout -b feature/chat-export

# 2. Make changes
# → src/components/chats/ChatExport.tsx
# → src/app/api/v2/chats/[id]/export.ts
# → tests/integration/chats.test.ts

# 3. Test locally
npm run test
npm run lint
npm run type-check

# 4. Commit with proper message
git add .
git commit -m "feat: Add chat export to PDF"

# 5. Push and create PR
git push origin feature/chat-export
```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:** feat, fix, docs, style, refactor, test, chore  
**Scope:** component, api, db, auth, analytics  
**Subject:** Lowercase, imperative, no period  

**Example:**
```
feat(chats): Add export to PDF functionality

- Added ChatExport component with formatting options
- Added /api/v2/chats/:id/export endpoint
- Tested with 10+ PDFs, all rendering correctly
- Exported data includes metadata and timestamps

Fixes #1234
```

### Code Review

Before merging, ensure:
- ✅ Tests pass (`npm run test`)
- ✅ No lint errors (`npm run lint`)
- ✅ TypeScript strict (`npm run type-check`)
- ✅ No console.log() in production code
- ✅ Comments for complex logic
- ✅ Performance acceptable (Lighthouse > 90)

---

## 5. Testing

### Unit Tests

```bash
# Run all tests
npm run test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

**Example test:**
```typescript
// tests/unit/lib/utils.test.ts
import { formatDate } from '@/lib/utils';

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2026-06-07');
    expect(formatDate(date)).toBe('Jun 7, 2026');
  });
});
```

### Integration Tests

```bash
# Run integration tests
npm run test:integration

# Specific suite
npm run test -- chats.test.ts
```

**Example:**
```typescript
// tests/integration/chats.test.ts
import { createChat, sendMessage } from '@/lib/api';

describe('Chat API', () => {
  it('should create chat and send message', async () => {
    const chat = await createChat({ project_id: 'p1', title: 'Test' });
    expect(chat.id).toBeDefined();

    const message = await sendMessage(chat.id, { content: 'Hello' });
    expect(message.role).toBe('user');
  });
});
```

### E2E Tests

```bash
# Start dev server + run tests
npm run test:e2e

# Or run existing tests
npx playwright test
```

### Coverage Targets
- Statements: > 80%
- Branches: > 75%
- Functions: > 80%
- Lines: > 80%

---

## 6. Debugging

### Browser DevTools

```javascript
// In component
console.log('Debug:', variable);

// Or use breakpoints
debugger; // Pauses execution
```

### Next.js Debug Mode

```bash
# Start with debug logging
DEBUG=* npm run dev

# Or specific module
DEBUG=victor-ia:* npm run dev
```

### Backend Debugging

```bash
# Inspect Node.js process
node --inspect-brk ./node_modules/.bin/next dev

# Open Chrome DevTools → chrome://inspect
```

### Database Queries

```typescript
// Enable query logging
import { db } from '@/lib/db';

db.query.enableLogging = true;

// View SQL
const result = await db.query`SELECT * FROM chats`.sql;
```

---

## 7. Mobile App Development

### iOS (React Native with Expo)

```bash
# Navigate to mobile directory
cd mobile

# Install dependencies
npm install

# Start dev server
npm run start

# Run on iOS simulator
npm run ios

# Run on physical device
# → Scan QR code with Expo Go app
```

### Android (React Native with Expo)

```bash
# Start dev server (from mobile/)
npm run start

# Run on Android emulator
npm run android

# Run on physical device
# → Scan QR code with Expo Go app
```

### Building for Release

```bash
# iOS TestFlight build
eas build --platform ios

# iOS App Store build
eas build --platform ios --auto-submit

# Android Google Play build
eas build --platform android

# Android APK (direct install)
eas build --platform android --local
```

### Mobile Debugging

```javascript
// In mobile app
import { useDevTools } from 'expo-dev-tools';

// View logs in Expo CLI console
console.log('Mobile debug:', data);

// Or use React Native Debugger
// → https://github.com/jhen0409/react-native-debugger
```

---

## 8. API Development

### Adding New Endpoint

```typescript
// src/app/api/v2/chats/[id]/archive.ts
import { NextRequest, NextResponse } from 'next/server';
import { authenticate } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Authenticate
    const user = await authenticate(req);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    // Validate
    const chatId = params.id;
    if (!chatId) return NextResponse.json({ error: 'Missing chat ID' }, { status: 400 });

    // Business logic
    const chat = await db.query`
      UPDATE chats 
      SET archived = true, archived_at = NOW()
      WHERE id = ${chatId} AND user_id = ${user.uid}
      RETURNING *
    `;

    if (!chat.rows[0]) {
      return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
    }

    // Response
    return NextResponse.json({
      status: 'success',
      data: chat.rows[0],
      meta: { timestamp: new Date().toISOString() }
    });
  } catch (error) {
    console.error('Archive chat error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
```

### API Response Format

```typescript
interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  error?: string;
  meta?: {
    timestamp: string;
    request_id?: string;
    pagination?: {
      page: number;
      limit: number;
      total: number;
    };
  };
}
```

### Request Validation

```typescript
import { z } from 'zod';

const CreateChatSchema = z.object({
  project_id: z.string().min(1),
  title: z.string().min(1).max(200),
  description: z.string().optional(),
});

// In endpoint
const body = await req.json();
const validated = CreateChatSchema.parse(body);
```

---

## 9. Database Management

### Migrations

```bash
# Create new migration
npm run db:migrate:create chat_archived_field

# Run pending migrations
npm run db:migrate:up

# Rollback last migration
npm run db:migrate:down

# Show migration status
npm run db:migrate:status
```

### Example Migration

```sql
-- migrations/2026-06-07_001_add_archived_field.sql
ALTER TABLE chats ADD COLUMN archived BOOLEAN DEFAULT false;
ALTER TABLE chats ADD COLUMN archived_at TIMESTAMP NULL;

CREATE INDEX idx_chats_archived ON chats(archived, user_id);
```

### Seeding (Development Only)

```bash
# Seed database with test data
npm run db:seed

# Seed specific tables
npm run db:seed -- --tables=projects,chats
```

### Backup & Restore

```bash
# Backup database
npm run db:backup

# Restore from backup
npm run db:restore backup-2026-06-07.sql
```

---

## 10. Performance Optimization

### Lighthouse Targets
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

### Image Optimization

```typescript
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={100}
  height={100}
  quality={85}
  priority={false}
/>
```

### Code Splitting

```typescript
// Dynamic imports for large components
import dynamic from 'next/dynamic';

const AnalyticsChart = dynamic(() => import('@/components/AnalyticsChart'), {
  loading: () => <div>Loading...</div>,
});
```

### Caching Strategy

```typescript
// Cache API responses
// Set in route handlers
export const dynamic = 'force-dynamic'; // Disable caching
export const revalidate = 3600; // Cache 1 hour
```

### Database Query Optimization

```typescript
// ✅ Good: Select only needed fields
const chats = await db.query`
  SELECT id, title, created_at FROM chats WHERE user_id = ${uid}
`;

// ❌ Bad: Select all fields
const chats = await db.query`SELECT * FROM chats WHERE user_id = ${uid}`;

// ✅ Good: Use indexes
// CREATE INDEX idx_chats_user_created ON chats(user_id, created_at);
```

### Monitoring

```bash
# Check bundle size
npm run analyze

# View performance metrics
# → Vercel Dashboard → Project → Analytics → Web Vitals
```

---

## Quick Reference

### Useful Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Lint code
npm run type-check       # Type check
npm run test             # Run tests
npm run test:coverage    # Coverage report
npm run format           # Format code
npm run db:migrate:up    # Run migrations
npm run db:seed          # Seed database
npm run analyze          # Bundle analysis
```

### Common Issues

**Q: Port 3000 already in use**
```bash
# Kill process
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

**Q: TypeScript errors after git pull**
```bash
npm run type-check
# If still issues:
rm -rf .next node_modules
npm install
npm run build
```

**Q: Database migrations failed**
```bash
# Check status
npm run db:migrate:status

# Manually rollback
npm run db:migrate:down

# Then try again
npm run db:migrate:up
```

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Questions?** Create issue in GitHub or email dev@victor-ia.com
