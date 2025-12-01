import { connect } from 'preact-redux';
import type { RootState } from '../store';

// 由于preact-redux版本不支持useDispatch和useSelector hooks
// 我们提供connect HOC的替代方案
export const useAppDispatch = () => {
  console.warn('useAppDispatch is not available in this version of preact-redux. Use connect HOC instead.');
  return () => {};
};

export const useAppSelector = (selector: (state: RootState) => any) => {
  console.warn('useAppSelector is not available in this version of preact-redux. Use connect HOC instead.');
  // Return a default value using the selector to avoid unused parameter error
  return selector({} as RootState);
};

// 提供connect HOC的导出
export { connect };