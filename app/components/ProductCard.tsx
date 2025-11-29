import Image from 'next/image';

interface ProductCardProps {
  id: string;
  title: string;
  price: string;
  imageUrl?: string;
  badge?: {
    text: string;
    bgColor: string;
  };
}

export default function ProductCard({ id, title, price, imageUrl, badge }: ProductCardProps) {
  return (
    <div className="bg-black border border-white rounded-lg p-6 flex flex-col h-full transition-transform hover:scale-105">
      {/* Image Container */}
      <div className="relative w-full aspect-square mb-4 bg-white/5 rounded-lg overflow-hidden border border-white/20">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-white/30 text-sm font-poppins">Image Placeholder</span>
          </div>
        )}
      </div>

      {/* Badge */}
      {badge && (
        <div className="mb-3">
          <div 
            className="inline-block rounded-full px-4 py-2 transform rotate-6"
            style={{ backgroundColor: badge.bgColor }}
          >
            <p className="text-white text-xs font-bold uppercase font-poppins whitespace-nowrap">
              {badge.text}
            </p>
          </div>
        </div>
      )}

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-white text-lg font-semibold mb-2 font-poppins uppercase">
          {title}
        </h3>
        <p className="text-white text-xl font-bold font-poppins mt-auto">
          {price}
        </p>
      </div>
    </div>
  );
}

