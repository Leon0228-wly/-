import type { Product } from '../types';

// 生成模拟商品数据
const generateProducts = (): Product[] => {
  const categories = ['电子产品', '服装', '家居', '美妆', '食品', '图书', '运动', '玩具'];
  const products: Product[] = [];
  
  for (let i = 1; i <= 100; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const price = parseFloat((Math.random() * 990 + 10).toFixed(2));
    const originalPrice = parseFloat((Math.random() * (price * 1.5 - price) + price).toFixed(2));
    
    products.push({
      id: i,
      name: `商品 ${i}`,
      price: price,
      originalPrice: Math.random() > 0.5 ? originalPrice : undefined,
      description: `这是商品 ${i} 的描述，它是一款非常棒的产品。`,
      image: `https://picsum.photos/seed/product${i}/300/300.jpg`,
      category: category,
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
      reviews: Math.floor(Math.random() * 5000) + 10,
      sales: Math.floor(Math.random() * 10000) + 50,
      stock: Math.floor(Math.random() * 100),
      specs: [
        {
          id: 'color',
          name: '颜色',
          options: [
            { id: 'red', name: '红色' },
            { id: 'blue', name: '蓝色' },
            { id: 'black', name: '黑色' },
            { id: 'white', name: '白色' },
          ]
        },
        {
          id: 'size',
          name: '尺寸',
          options: [
            { id: 's', name: 'S' },
            { id: 'm', name: 'M' },
            { id: 'l', name: 'L' },
            { id: 'xl', name: 'XL' },
          ]
        }
      ]
    });
  }
  
  return products;
};

// 生成一次商品数据，保持一致性
const productsData = generateProducts();

// 模拟API函数
export const fetchProducts = async (): Promise<Product[]> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  return productsData;
};

export const fetchProductById = async (id: number): Promise<Product | null> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  const product = productsData.find(p => p.id === id);
  return product || null;
};