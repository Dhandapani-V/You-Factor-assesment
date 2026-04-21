import { useDispatch, useSelector } from 'react-redux';

// Typed hooks for better TypeScript support (can be used with plain JS too)
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;