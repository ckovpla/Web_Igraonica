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
import ProfileScreen from './screens/ProfileScreen';
import ReviewsScreen from './screens/ReviewsScreen';
import ComputersScreen from './screens/ComputersScreen';
import GamesScreen from './screens/GamesScreen';
import AdminScreen from './screens/AdminScreen';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import BookingScreen from './screens/BookingScreen';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<App />}>
            <Route index element={<HomeScreen />} />
            <Route path='login' element={<LoginScreen />} />
            <Route path='register' element={<RegisterScreen />} />
            <Route path='shop' element={<ShopScreen />} />
            <Route path='product/:id' element={<ProductScreen />} />
            <Route path='cart' element={<CartScreen />} />
            <Route path='reviews' element={<ReviewsScreen />} />
            <Route path='computers' element={<ComputersScreen />} />
            <Route path='games' element={<GamesScreen />} />
            <Route path='booking' element={<BookingScreen />} />
            <Route element={<PrivateRoute />}>
              <Route path='profile' element={<ProfileScreen />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path='admin' element={<AdminScreen />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
