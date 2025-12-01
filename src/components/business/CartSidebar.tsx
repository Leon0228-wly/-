import type { FunctionComponent } from 'preact';
import { connect } from 'preact-redux';
import { 
  selectCartItems, 
  selectCartIsOpen, 
  selectCartTotal,
  removeFromCart,
  updateQuantity,
  closeCart 
} from '../../store/modules/cart';
import { formatPrice } from '../../utils/productUtils';
import { Link } from 'preact-router';
import type { LinkProps } from '../../types/link';

interface CartSidebarProps {
  cartItems: any[];
  isOpen: boolean;
  cartTotal: number;
  dispatch: any;
}

const CartSidebar: FunctionComponent<CartSidebarProps> = ({ 
  cartItems, 
  isOpen, 
  cartTotal, 
  dispatch 
}) => {

  const handleRemoveFromCart = (productId: number, selectedSpecs?: Record<string, string>) => {
    dispatch(removeFromCart({ productId, selectedSpecs }));
  };

  const handleUpdateQuantity = (productId: number, quantity: number, selectedSpecs?: Record<string, string>) => {
    dispatch(updateQuantity({ productId, quantity, selectedSpecs }));
  };

  const handleCloseCart = () => {
    dispatch(closeCart());
  };

  const getSelectedSpecsText = (selectedSpecs?: Record<string, string>) => {
    if (!selectedSpecs || Object.keys(selectedSpecs).length === 0) return '';
    
    return Object.values(selectedSpecs).join(', ');
  };

  return (
    <>
      {/* 遮罩层 */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={handleCloseCart}
        />
      )}
      
      {/* 购物车侧边栏 */}
      <div className={`fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* 头部 */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-semibold">购物车</h2>
            <button
              onClick={handleCloseCart}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* 购物车内容 */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-8">
                <svg className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p className="text-gray-500">购物车是空的</p>
              </div>
            ) : (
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
                        <div className="flex items-center">
                          <button
                            onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1, item.selectedSpecs)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="mx-2 w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1, item.selectedSpecs)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFromCart(item.product.id, item.selectedSpecs)}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* 底部 */}
          {cartItems.length > 0 && (
            <div className="border-t p-4">
              <div className="flex justify-between mb-4">
                <span className="text-lg font-semibold">总计:</span>
                <span className="text-lg font-bold text-red-600">{formatPrice(cartTotal)}</span>
              </div>
              <Link {...({ href: "/checkout", onClick: handleCloseCart, className: "block w-full bg-indigo-600 text-white text-center py-3 rounded-md hover:bg-indigo-700 transition-colors" } as LinkProps)}>
                去结算
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => ({
  cartItems: selectCartItems(state),
  isOpen: selectCartIsOpen(state),
  cartTotal: selectCartTotal(state),
});

export default connect(mapStateToProps)(CartSidebar);