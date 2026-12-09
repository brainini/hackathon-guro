import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // env("DATABASE_URL")는 값이 없으면 예외를 던져 CI/Vercel의 `prisma generate`가 실패함.
    // generate는 DB 접속이 필요 없으므로 선택값으로 둔다. (migrate 등은 DATABASE_URL 필요)
    url: process.env.DATABASE_URL,
  },
});
