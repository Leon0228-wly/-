import type { Product, FilterState } from '../types';

// 根据筛选条件过滤商品
export const filterProducts = (products: Product[], filters: FilterState): Product[] => {
  return products.filter(product => {
    // 分类筛选
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    
    // 价格范围筛选
    if (product.price < filters.minPrice || product.price > filters.maxPrice) {
      return false;
    }
    
    // 搜索查询筛选
    if (filters.searchQuery && !product.name.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
      return false;
    }
    
    return true;
  });
};

// 根据排序条件排序商品
export const sortProducts = (products: Product[], sortBy: string): Product[] => {
  const sortedProducts = [...products];
  
  switch (sortBy) {
    case 'priceAsc':
      return sortedProducts.sort((a, b) => a.price - b.price);
    case 'priceDesc':
      return sortedProducts.sort((a, b) => b.price - a.price);
    case 'sales':
      return sortedProducts.sort((a, b) => b.sales - a.sales);
    default:
      return sortedProducts;
  }
};

// 格式化价格
export const formatPrice = (price: number): string => {
  return `¥${price.toFixed(2)}`;
};

// 获取商品分类列表
export const getCategories = (products: Product[]): string[] => {
  const categories = new Set(products.map(product => product.category));
  return Array.from(categories);
};

// 分页处理
export const paginateProducts = (products: Product[], currentPage: number, itemsPerPage: number) => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return products.slice(startIndex, endIndex);
};

// 计算总页数
export const getTotalPages = (totalItems: number, itemsPerPage: number): number => {
  return Math.ceil(totalItems / itemsPerPage);
};