import { StackSection } from "@/features/stack-smoke/components/StackSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-12 px-6 py-16 md:px-8 md:py-24">
        <header className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">
            AFIPE · smoke test da stack
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Página inicial
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Esta página valida que o frontend (Next.js) sobe corretamente e que
            os padrões do projeto — Tailwind, shadcn/ui e UX — estão aplicados.
            Use-a como base antes de evoluir para features reais.
          </p>
        </header>
        <StackSection />
      </main>
    </div>
  );
}
