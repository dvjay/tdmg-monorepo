import { Button, Input } from '@tdmg/shadcn';
import { Card, PageHeader } from '@tdmg/ui';
import { clamp } from '@tdmg/util';
import { fonts } from '@tdmg/fonts';

export default function App() {
  const items = [
    { name: '@tdmg/ui', purpose: 'Composed components' },
    { name: '@tdmg/shadcn', purpose: 'shadcn-style primitives' },
    { name: '@tdmg/util', purpose: 'TS helpers (cn, clamp, sleep)' },
    { name: '@tdmg/fonts', purpose: 'Shared font tokens' },
  ];

  return (
    <main className="mx-auto max-w-3xl p-8" style={{ fontFamily: fonts.sans }}>
      <PageHeader title="TDMG Docs" subtitle="Component & utilities reference" />

      <Card
        title="Buttons"
        action={{ label: 'Source', onClick: () => window.alert('packages/shadcn') }}
      >
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </Card>

      <div className="mt-4">
        <Card title="Input">
          <Input placeholder="Type something..." />
        </Card>
      </div>

      <div className="mt-4">
        <Card title="Packages">
          <ul className="space-y-1 text-sm text-slate-700">
            {items.map((it) => (
              <li key={it.name}>
                <code className="font-mono text-xs">{it.name}</code> — {it.purpose}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            clamp(42, 0, 10) = {clamp(42, 0, 10)} (from @tdmg/util)
          </p>
        </Card>
      </div>
    </main>
  );
}
