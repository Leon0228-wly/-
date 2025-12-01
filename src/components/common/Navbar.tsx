import type { FunctionComponent } from 'preact';
import { connect } from 'preact-redux';
import { selectCartItemCount, toggleCart } from '../../store/modules/cart';
import { Link } from 'preact-router';
import type { LinkProps } from '../../types/link';

interface NavbarProps {
  title?: string;
  cartItemCount: number;
  dispatch: any;
}

const Navbar: FunctionComponent<NavbarProps> = ({ 
  title = 'E-Mart',
  cartItemCount,
  dispatch
}) => {

  const handleToggleCart = () => {
    dispatch(toggleCart());
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link {...({ href: '/', className: 'text-xl font-bold text-indigo-600' } as LinkProps)}>
              {title}
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link {...({ href: '/', className: 'text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium' } as LinkProps)}>
                  首页
                </Link>
                <Link {...({ href: '/products', className: 'text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium' } as LinkProps)}>
                  商品列表
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <button
                onClick={handleToggleCart}
                className="p-2 rounded-full text-gray-700 hover:text-indigo-600 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className="md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link {...({ href: '/', className: 'text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium' } as LinkProps)}>
            首页
          </Link>
          <Link {...({ href: '/products', className: 'text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium' } as LinkProps)}>
            商品列表
          </Link>
        </div>
      </div>
    </nav>
  );
};

const mapStateToProps = (state: any) => ({
  cartItemCount: selectCartItemCount(state),
});

export default connect(mapStateToProps)(Navbar);