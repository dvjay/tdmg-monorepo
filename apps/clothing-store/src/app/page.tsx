import { Button, Input } from '@tdmg/shadcn';
import { Card, PageHeader } from '@tdmg/ui';

const categories = ['All', 'Men', 'Women', 'Accessories', 'Sale'];

const products = [
  { id: 1, name: 'Classic White Tee', price: '$29', category: 'Men', description: 'Essential crew-neck tee in premium cotton.' },
  { id: 2, name: 'Slim Chinos', price: '$69', category: 'Men', description: 'Tapered fit chinos for a clean everyday look.' },
  { id: 3, name: 'Linen Shirt', price: '$89', category: 'Women', description: 'Relaxed linen shirt, perfect for warm weather.' },
  { id: 4, name: 'High-Rise Jeans', price: '$99', category: 'Women', description: 'Flattering high-rise cut in stretch denim.' },
  { id: 5, name: 'Canvas Tote', price: '$39', category: 'Accessories', description: 'Sturdy canvas tote with interior pockets.' },
  { id: 6, name: 'Merino Sweater', price: '$119', category: 'Men', description: 'Soft merino wool crewneck for all seasons.' },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <PageHeader
        title="Clothing Store"
        subtitle="Modern essentials for every wardrobe"
      />

      <div className="mb-6 flex gap-2">
        <Input placeholder="Search products..." className="max-w-sm" />
        <Button>Search</Button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button key={cat} variant={cat === 'All' ? 'default' : 'outline'} size="sm">
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card
            key={product.id}
            title={product.name}
            action={{ label: 'Add to cart', onClick: () => {} }}
          >
            <div className="space-y-2">
              <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                {product.category}
              </span>
              <p className="text-sm text-slate-600">{product.description}</p>
              <p className="font-semibold text-slate-900">{product.price}</p>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
