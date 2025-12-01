import type { FunctionComponent } from 'preact';
import { Link } from 'preact-router';
import type { LinkProps } from '../types/link';
import { connect } from 'preact-redux';
import { 
  selectCartItems, 
  selectCartTotal,
  clearCart 
} from '../store/modules/cart';
import { formatPrice } from '../utils/productUtils';

interface CheckoutPageProps {
  cartItems: any[];
  cartTotal: number;
  dispatch: any;
}

const CheckoutPage: FunctionComponent<CheckoutPageProps> = ({ 
  cartItems, 
  cartTotal, 
  dispatch 
}) => {

  const shippingFee = cartTotal >= 99 ? 0 : 10;
  const total = cartTotal + shippingFee;
  
  // 处理提交订单
  const handleSubmitOrder = () => {
    // 这里应该有实际的订单提交逻辑
    alert('订单提交成功！');
    dispatch(clearCart());
    // 跳转到订单成功页面
    // window.location.href = '/order-success';
  };
  
  // 获取选中规格的文本
  const getSelectedSpecsText = (selectedSpecs?: Record<string, string>) => {
    if (!selectedSpecs || Object.keys(selectedSpecs).length === 0) return '';
    
    return Object.values(selectedSpecs).join(', ');
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <svg className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-gray-500 text-lg mb-4">购物车是空的</p>
          <Link {...({ 
            href: "/products", 
            className: "bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors inline-block"
          } as LinkProps)}>
            去购物
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">结算</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 订单商品 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 收货地址 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">收货地址</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">收货人</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="请输入收货人姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input 
                    type="tel" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="请输入联系电话"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">详细地址</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="请输入详细地址"
                />
              </div>
            </div>
          </div>
          
          {/* 支付方式 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">支付方式</h2>
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="radio" name="payment" className="mr-2" defaultChecked />
                <span>支付宝</span>
              </label>
              <label className="flex items-center">
                <input type="radio" name="payment" className="mr-2" />
                <span>微信支付</span>
              </label>
              <label className="flex items-center">
                <input type="radio" name="payment" className="mr-2" />
                <span>银行卡</span>
              </label>
            </div>
          </div>
          
          {/* 商品列表 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">订单商品</h2>
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={`${item.product.id}-${index}`} className="flex border-b pb-4">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="ml-4 flex-1">
                    <h3 className="font-medium text-gray-800">{item.product.name}</h3>
                    {item.selectedSpecs && (
                      <p className="text-sm text-gray-500">
                        {getSelectedSpecsText(item.selectedSpecs)}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-semibold text-red-600">
                        {formatPrice(item.product.price)}
                      </span>
                      <span className="text-sm text-gray-500">x {item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* 订单汇总 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-lg font-semibold mb-4">订单汇总</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>商品总额</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>运费</span>
                <span>{shippingFee === 0 ? '免运费' : formatPrice(shippingFee)}</span>
              </div>
              {shippingFee > 0 && (
                <div className="text-sm text-gray-500">
                  满99元免运费
                </div>
              )}
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>总计</span>
                <span className="text-red-600">{formatPrice(total)}</span>
              </div>
            </div>
            
            <button
              onClick={handleSubmitOrder}
              className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition-colors"
            >
              提交订单
            </button>
            
            <Link {...({ 
              href: "/products", 
              className: "block w-full text-center mt-4 text-indigo-600 hover:text-indigo-800"
            } as LinkProps)}>
              继续购物
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  cartItems: selectCartItems(state),
  cartTotal: selectCartTotal(state)
});

export default connect(mapStateToProps)(CheckoutPage);