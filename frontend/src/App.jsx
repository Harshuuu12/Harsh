import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { useContext } from 'react';

// Pages
import Home from './pages/home';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import About from './pages/About';
import Contacts from './pages/Contacts';
import PlaceOrder from './pages/PlaceOrder';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Fotter';

// Admin
import AdminPanel from './Admin/AdminPanel';
import ProductList from './Admin/ProductList';
import OrderList from './Admin/OrderList';
import AddProduct from './Admin/AddProduct';
import AdminLogin from './Admin/AdminLogin';
import { ShopContext } from './context/Shopcontext';

const App = () => {
  const location = useLocation();
  const { isAdmin } = useContext(ShopContext);
  const isAdminRoute = location.pathname.startsWith('/admin') || location.pathname === '/admin-login';

  return (
    <>
      <ToastContainer />
      {!isAdminRoute && <Navbar />}

      <div className={`${!isAdminRoute ? 'px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]' : ''}`}>
        <Routes>
          {/* User Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/collection' element={<Collection />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/placeorder' element={<PlaceOrder />} />
          <Route path='/orders' element={<Orders />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contacts />} />

          {/* Admin Login Route */}
          <Route path='/admin-login' element={<AdminLogin />} />

          {/* Admin Routes - Protected */}
          <Route path='/admin' element={isAdmin ? <AdminPanel /> : <Navigate to="/admin-login" />}>
            <Route index element={<Navigate to="products" />} />
            <Route path='products' element={isAdmin ? <ProductList /> : <Navigate to="/admin-login" />} />
            <Route path='orders' element={isAdmin ? <OrderList /> : <Navigate to="/admin-login" />} />
            <Route path='add-product' element={isAdmin ? <AddProduct /> : <Navigate to="/admin-login" />} />
          </Route>
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
