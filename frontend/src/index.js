import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import store from './store';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import App from './App';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ShopScreen from './screens/ShopScreen';
import ProductScreen from './screens/ProductScreen';
import CartScreen from './screens/CartScreen';
import ShippingScreen from './screens/ShippingScreen';
import PlaceOrderScreen from './screens/PlaceOrderScreen';
import OrderScreen from './screens/OrderScreen';
import ProfileScreen from './screens/ProfileScreen';
import ReviewsScreen from './screens/ReviewsScreen';
import ComputersScreen from './screens/ComputersScreen';
import GamesScreen from './screens/GamesScreen';
import BookingScreen from './screens/BookingScreen';
import AdminScreen from './screens/AdminScreen';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<App />}>
            {/* Public */}
            <Route index element={<HomeScreen />} />
            <Route path='login' element={<LoginScreen />} />
            <Route path='register' element={<RegisterScreen />} />
            <Route path='shop' element={<ShopScreen />} />
            <Route path='product/:id' element={<ProductScreen />} />
            <Route path='computers' element={<ComputersScreen />} />
            <Route path='games' element={<GamesScreen />} />
            <Route path='reviews' element={<ReviewsScreen />} />

            {/* Private - ulogovani */}
            <Route element={<PrivateRoute />}>
              <Route path='cart' element={<CartScreen />} />
              <Route path='shipping' element={<ShippingScreen />} />
              <Route path='placepayment' element={<PlaceOrderScreen />} />
              <Route path='order/:id' element={<OrderScreen />} />
              <Route path='profile' element={<ProfileScreen />} />
              <Route path='booking' element={<BookingScreen />} />
            </Route>

            {/* Admin only */}
            <Route element={<AdminRoute />}>
              <Route path='admin' element={<AdminScreen />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
