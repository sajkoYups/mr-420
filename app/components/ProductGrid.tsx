import ProductCard from './ProductCard';

// Placeholder product data - user will replace with actual data
const products = [
  {
    id: '1',
    title: 'Product 1',
    price: '$29.99',
    badge: { text: 'BUY 2 + 1 FREE', bgColor: '#8E3B96' },
  },
  {
    id: '2',
    title: 'Product 2',
    price: '$34.99',
    badge: { text: 'BUY 3 GET EXTRA 1 FREE', bgColor: '#008F70' },
  },
  {
    id: '3',
    title: 'Product 3',
    price: '$24.99',
  },
  {
    id: '4',
    title: 'Product 4',
    price: '$39.99',
    badge: { text: 'PACK OF 10 PCS', bgColor: '#F79230' },
  },
  {
    id: '5',
    title: 'Product 5',
    price: '$27.99',
  },
  {
    id: '6',
    title: 'Product 6',
    price: '$31.99',
    badge: { text: 'FREE GRINDER & ROLLING PAPER', bgColor: '#A64798' },
  },
  {
    id: '7',
    title: 'Product 7',
    price: '$22.99',
  },
  {
    id: '8',
    title: 'Product 8',
    price: '$36.99',
    badge: { text: '2 + 2 FREE', bgColor: '#00A86A' },
  },
  {
    id: '9',
    title: 'Product 9',
    price: '$28.99',
  },
  {
    id: '10',
    title: 'Product 10',
    price: '$33.99',
  },
  {
    id: '11',
    title: 'Product 11',
    price: '$26.99',
    badge: { text: 'BUY 3 + 1 FREE', bgColor: '#F06841' },
  },
  {
    id: '12',
    title: 'Product 12',
    price: '$30.99',
  },
];

export default function ProductGrid() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-4xl font-bold mb-12 text-center font-poppins uppercase tracking-tight">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              badge={product.badge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

