import type { FunctionComponent } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { connect } from 'preact-redux';
import { 
  setCategory, 
  setPriceRange, 
  setSortBy, 
  setSearchQuery,
  selectFilter 
} from '../../store/modules/filter';
import { selectProducts } from '../../store/modules/products';
import { getCategories } from '../../utils/productUtils';

interface FilterProps {
  filter: any;
  products: any[];
  dispatch: any;
  onFilterChange?: (newFilter: any) => void;
}

const Filter: FunctionComponent<FilterProps> = ({ 
  filter, 
  products, 
  dispatch, 
  onFilterChange 
}) => {
  const categories = getCategories(products);
  
  const [localSearchQuery, setLocalSearchQuery] = useState(filter.searchQuery);
  const [localMinPrice, setLocalMinPrice] = useState(filter.minPrice);
  const [localMaxPrice, setLocalMaxPrice] = useState(filter.maxPrice);

  // 同步本地状态与Redux状态
  useEffect(() => {
    setLocalSearchQuery(filter.searchQuery);
    setLocalMinPrice(filter.minPrice);
    setLocalMaxPrice(filter.maxPrice);
  }, [filter.searchQuery, filter.minPrice, filter.maxPrice]);

  const handleCategoryChange = (category: string) => {
    dispatch(setCategory(category));
    if (onFilterChange) onFilterChange({ category });
  };

  const handlePriceRangeChange = () => {
    dispatch(setPriceRange({ min: localMinPrice, max: localMaxPrice }));
    if (onFilterChange) onFilterChange({ priceRange: { min: localMinPrice, max: localMaxPrice } });
  };

  const handleSortByChange = (sortBy: string) => {
    dispatch(setSortBy(sortBy as any));
    if (onFilterChange) onFilterChange({ sortBy });
  };

  const handleSearchSubmit = (e: Event) => {
    e.preventDefault();
    dispatch(setSearchQuery(localSearchQuery));
    if (onFilterChange) onFilterChange({ searchQuery: localSearchQuery });
  };

  const handleResetFilters = () => {
    dispatch(setCategory(''));
    dispatch(setPriceRange({ min: 0, max: 1000 }));
    dispatch(setSortBy('default'));
    dispatch(setSearchQuery(''));
    setLocalSearchQuery('');
    setLocalMinPrice(0);
    setLocalMaxPrice(1000);
    if (onFilterChange) onFilterChange({ category: '', priceRange: { min: 0, max: 1000 }, sortBy: 'default', searchQuery: '' });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <h3 className="text-lg font-semibold mb-4">筛选商品</h3>
      
      {/* 搜索框 */}
      <form onSubmit={handleSearchSubmit} className="mb-4">
        <div className="relative">
          <input
            type="text"
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery((e.target as HTMLInputElement).value)}
            placeholder="搜索商品..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="absolute right-2 top-2 text-gray-500 hover:text-indigo-600"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </form>
      
      {/* 分类筛选 */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">商品分类</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="category"
              checked={filter.category === ''}
              onChange={() => handleCategoryChange('')}
              className="mr-2"
            />
            全部分类
          </label>
          {categories.map(category => (
            <label key={category} className="flex items-center">
              <input
                type="radio"
                name="category"
                checked={filter.category === category}
                onChange={() => handleCategoryChange(category)}
                className="mr-2"
              />
              {category}
            </label>
          ))}
        </div>
      </div>
      
      {/* 价格范围筛选 */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">价格范围</h4>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            value={localMinPrice}
            onChange={(e) => setLocalMinPrice(Number((e.target as HTMLInputElement).value))}
            className="w-20 px-2 py-1 border border-gray-300 rounded"
            min="0"
          />
          <span>-</span>
          <input
            type="number"
            value={localMaxPrice}
            onChange={(e) => setLocalMaxPrice(Number((e.target as HTMLInputElement).value))}
            className="w-20 px-2 py-1 border border-gray-300 rounded"
            min="0"
          />
          <button
            onClick={handlePriceRangeChange}
            className="px-2 py-1 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700"
          >
            确定
          </button>
        </div>
      </div>
      
      {/* 排序 */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">排序方式</h4>
        <select
          value={filter.sortBy}
          onChange={(e) => handleSortByChange((e.target as HTMLSelectElement).value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="default">默认排序</option>
          <option value="priceAsc">价格从低到高</option>
          <option value="priceDesc">价格从高到低</option>
          <option value="sales">销量从高到低</option>
        </select>
      </div>
      
      {/* 重置按钮 */}
      <button
        onClick={handleResetFilters}
        className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
      >
        重置筛选
      </button>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  filter: selectFilter(state),
  products: selectProducts(state)
});

export default connect(mapStateToProps)(Filter);