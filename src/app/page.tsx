export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Hackathon Starter</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Next.js · TypeScript · Tailwind CSS · Prisma
        </p>
      </header>

      <section className="rounded-xl border border-zinc-200 p-5 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <p>
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">src/app/page.tsx</code>를
          수정해서 시작하세요.
        </p>
        <p className="mt-2">
          DB 연결 후에는{" "}
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
            import {"{ prisma }"} from &quot;@/lib/prisma&quot;
          </code>
          로 조회할 수 있습니다.
        </p>
      </section>
    </main>
  );
}
