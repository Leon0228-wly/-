import type { FunctionComponent } from 'preact';
import { Link } from 'preact-router';
import type { LinkProps } from '../types/link';


const HomePage: FunctionComponent = () => {
  console.log('HomePage rendering with static data');
  
  
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部横幅 */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">E-mart 电商</h1>
          <p className="text-xl mb-8">发现精选好物，享受品质生活</p>
          <Link {...({ 
            href: "/products", 
            className: "bg-white text-indigo-600 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors inline-block"
          } as LinkProps)}>
            立即购物
          </Link>
        </div>
      </section>
      
      {/* 特色分类 */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">热门分类</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['电子产品', '服装鞋包', '家居生活', '美妆护肤'].map((category, index) => (
              <Link {...({
                key: index,
                href: `/products?category=${encodeURIComponent(category)}`,
                className: "bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
              } as LinkProps)}>
                <div className="w-16 h-16 mx-auto mb-4 bg-indigo-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <h3 className="font-medium">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      
      
      
      
      {/* 品牌展示 */}
      <section className="py-12 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8">合作品牌</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { name: 'Apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=100&h=100&fit=crop' },
              { name: 'Samsung', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=100&h=100&fit=crop' },
              { name: 'Sony', logo: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=100&h=100&fit=crop' },
              { name: 'Nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop' },
              { name: 'Adidas', logo: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=100&h=100&fit=crop' },
              { name: 'Dyson', logo: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=100&h=100&fit=crop' }
            ].map((brand, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 flex items-center justify-center h-20 transition-transform hover:scale-105">
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="h-12 object-contain grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* 底部横幅 */}
      <section className="bg-gray-800 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">订阅我们的优惠信息</h2>
          <p className="mb-6">第一时间获取最新商品和独家优惠</p>
          <div className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="请输入您的邮箱" 
              className="flex-1 px-4 py-3 rounded-l-md text-gray-800"
            />
            <button className="bg-indigo-600 px-6 py-3 rounded-r-md hover:bg-indigo-700 transition-colors">
              订阅
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;