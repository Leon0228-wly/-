import type { FunctionComponent } from 'preact';
import { Link } from 'preact-router';
import type { LinkProps } from '../../types/link';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/productUtils';

interface ProductCardProps {
  product: Product;
}

const ProductCard: FunctionComponent<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link {...({ href: `/product/${product.id}`, className: 'block' } as LinkProps)}>
        <div className="relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-24 object-cover transition-transform duration-300 hover:scale-105"
          />

        </div>
        
        <div className="p-2">
          <h3 className="text-sm font-medium text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-xs text-gray-600 mb-1 line-clamp-1">{product.description}</p>
          
          <div className="flex items-center mb-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i} 
                  className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-600 ml-1">({product.reviews})</span>
          </div>
          
          <div className="flex items-center justify-between mb-1">
            <div>
              <span className="text-sm font-bold text-red-600">{formatPrice(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-gray-500 line-through ml-1">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-500">已售 {product.sales}</span>
          </div>
          
          <div className="text-xs text-gray-500">
            库存: {product.stock > 0 ? `${product.stock} 件` : '已售罄'}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;