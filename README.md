# Hackathon Starter

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Prisma 7 (SQLite)

## 시작하기

```bash
npm install                # 의존성 설치 (+ prisma generate 자동 실행)
cp .env.example .env       # 환경변수 (이미 있으면 생략)
npm run db:migrate         # 마이그레이션 적용 / dev.db 생성
npm run db:seed            # 샘플 데이터 넣기
npm run dev                # http://localhost:3000
```

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` / `start` | 프로덕션 빌드 / 실행 |
| `npm run lint` | ESLint |
| `npm run db:migrate` | 스키마 변경 → 마이그레이션 생성·적용 (`-- --name xxx`) |
| `npm run db:generate` | Prisma Client 재생성 (마이그레이션 후 필요) |
| `npm run db:push` | 마이그레이션 없이 스키마를 DB에 바로 반영 (빠른 프로토타이핑) |
| `npm run db:seed` | `prisma/seed.ts` 실행 |
| `npm run db:studio` | Prisma Studio (DB GUI) |
| `npm run db:reset` | DB 초기화 후 마이그레이션 + 시드 재실행 |

## 구조

```
prisma/
  schema.prisma      # 데이터 모델 (User, Post 예시)
  seed.ts            # 시드 데이터
  migrations/
prisma.config.ts     # Prisma CLI 설정 (DB URL, 시드 명령)
src/
  app/               # App Router 페이지
  lib/prisma.ts      # PrismaClient 싱글톤 — `import { prisma } from "@/lib/prisma"`
  generated/prisma/  # 생성된 Prisma Client (gitignore)
```

## 참고

- 스키마를 바꾼 뒤에는 `npm run db:migrate` → `npm run db:generate` 순서로 실행하세요 (Prisma 7은 migrate 시 Client를 자동 생성하지 않습니다).
- `next.config.ts`에 **Cache Components**가 켜져 있습니다. DB 조회처럼 요청마다 달라지는 데이터는 `await connection()` 후 조회하고, 해당 컴포넌트를 `<Suspense>`로 감싸세요.
- 현재는 DB 미연결 상태입니다. 배포(Vercel)에서 DB를 쓰려면 SQLite 대신 호스팅 DB(Postgres, Turso 등)로 바꾸고 Vercel 환경변수에 `DATABASE_URL`을 등록하세요.
- PostgreSQL로 바꾸려면 `schema.prisma`의 `provider`를 `postgresql`로, 어댑터를 `@prisma/adapter-pg`로 교체하면 됩니다.
