import type { FunctionComponent } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { fetchProductById } from '../data/api';
import type { Product } from '../types';

const ProductDetailPage: FunctionComponent = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // 从URL获取商品ID
  const productId = parseInt(window.location.pathname.split('/').pop() || '1');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchProductById(productId);
        setProduct(data);
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      alert(`已添加 ${quantity} 件 ${product.name} 到购物车`);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="text-center">
          <p className="text-gray-600">商品不存在</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 商品图片 - 只显示一张图片 */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* 商品信息 */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              <span className="text-yellow-400 text-lg">★★★★★</span>
              <span className="ml-2 text-gray-600">{product.rating} ({product.reviews} 条评价)</span>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-2xl font-bold text-gray-800">${product.price}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-medium">
                    省 ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* 数量选择 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">数量</label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center"
              >
                -
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 bg-gray-200 rounded-md flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* 添加到购物车按钮 */}
          <div className="flex space-x-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-md font-medium hover:bg-indigo-700 transition-colors"
            >
              加入购物车
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-md font-medium hover:bg-gray-50 transition-colors">
              立即购买
            </button>
          </div>

          {/* 商品规格选项 */}
          {product.specs && product.specs.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">商品规格</h3>
              {product.specs.map((spec) => (
                <div key={spec.id} className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">{spec.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {spec.options.map((option) => (
                      <button
                        key={option.id}
                        className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors"
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 商品信息 */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">商品信息</h3>
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex">
              <span className="w-32 text-gray-600 font-medium">商品ID</span>
              <span className="text-gray-800">{product.id}</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-600 font-medium">分类</span>
              <span className="text-gray-800">{product.category}</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-600 font-medium">库存状态</span>
              <span className="text-gray-800">{product.stock > 0 ? `有货 (${product.stock}件)` : '缺货'}</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-600 font-medium">评分</span>
              <span className="text-gray-800">{product.rating} / 5.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;