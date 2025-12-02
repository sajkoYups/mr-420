import ProductCard from './ProductCard';

// Product data - add imageUrl to show images
// Images in the public folder are referenced with paths starting with /
const products = [
  {
    id: '1',
    title: 'Super Hemp Extract Sticks - Blue Razz',
    price: '$29.99',
    badge: { text: 'BUY 2 + 1 FREE', bgColor: '#8E3B96' },
    imageUrl: '/NEW pouch 420 blue 5pcs.jpg',
  },
  {
    id: '2',
    title: 'Super Hemp Extract Sticks - Cherry',
    price: '$34.99',
    badge: { text: 'BUY 3 GET EXTRA 1 FREE', bgColor: '#008F70' },
    imageUrl: '/NEW pouch 420 cherry 5pcs.jpg',
  },
  {
    id: '3',
    title: 'Super Hemp Extract Sticks - Cocoa',
    price: '$24.99',
    imageUrl: '/NEW pouch 420 cocoa 6pcs.jpg',
  },
  {
    id: '4',
    title: 'Super Hemp Extract Sticks - Citrus',
    price: '$39.99',
    badge: { text: 'PACK OF 10 PCS', bgColor: '#F79230' },
    imageUrl: '/NEW pouch 420 citrus 5pcs.jpg',
  },
  {
    id: '5',
    title: 'Super Hemp Extract Sticks - Pine',
    price: '$27.99',
    imageUrl: '/NEW pouch 420 pine 6pcs.jpg',
  },
  {
    id: '6',
    title: 'Super Hemp Extract Sticks - Strawberry',
    price: '$31.99',
    badge: { text: 'FREE GRINDER & ROLLING PAPER', bgColor: '#A64798' },
    imageUrl: '/NEW pouch 420 strawberry 6pcs.jpg',
  },
  {
    id: '7',
    title: 'Product 7',
    price: '$22.99',
    // No imageUrl - will show placeholder
  },
  {
    id: '8',
    title: 'Product 8',
    price: '$36.99',
    badge: { text: '2 + 2 FREE', bgColor: '#00A86A' },
    // No imageUrl - will show placeholder
  },
  // {
  //   id: '9',
  //   title: 'Product 9',
  //   price: '$28.99',
  //   // No imageUrl - will show placeholder
  // },
  // {
  //   id: '10',
  //   title: 'Product 10',
  //   price: '$33.99',
  //   // No imageUrl - will show placeholder
  // },
  // {
  //   id: '11',
  //   title: 'Product 11',
  //   price: '$26.99',
  //   badge: { text: 'BUY 3 + 1 FREE', bgColor: '#F06841' },
  //   // No imageUrl - will show placeholder
  // },
  // {
  //   id: '12',
  //   title: 'Product 12',
  //   price: '$30.99',
  //   // No imageUrl - will show placeholder
  // },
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
              imageUrl={product.imageUrl}
              badge={product.badge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

