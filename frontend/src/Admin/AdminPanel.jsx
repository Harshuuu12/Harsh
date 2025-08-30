import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, List, PlusCircle, ShoppingCart } from 'lucide-react';

const AdminPanel = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin-login');
  };

  const navItems = [
    { label: 'Product List', to: '/admin/products', icon: <List className="w-4 h-4" /> },
    { label: 'Order List', to: '/admin/orders', icon: <ShoppingCart className="w-4 h-4" /> },
    { label: 'Add Product', to: '/admin/add-product', icon: <PlusCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-xl font-bold mb-6 text-gray-800">Admin Panel</h2>
        <ul className="space-y-3">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium ${
                  location.pathname === item.to
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 w-full text-left rounded-lg text-red-600 hover:bg-red-50 font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminPanel;
