import { Button, Input } from '@tdmg/shadcn';
import { Card, PageHeader } from '@tdmg/ui';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <PageHeader title="tdmgui" subtitle="Main TDMG application" />

      <Card title="Welcome">
        <p className="text-sm text-slate-700">
          This is the tdmgui Next.js app. It consumes shared workspace packages.
        </p>
        <div className="mt-4 flex gap-2">
          <Button>Get started</Button>
          <Button variant="outline">Docs</Button>
        </div>
      </Card>

      <div className="mt-4">
        <Card title="Quick search">
          <Input placeholder="Search the catalog..." />
        </Card>
      </div>
    </main>
  );
}
