import { createContext, useState, useEffect } from "react";
import { products as initialProducts } from "../assets/assets";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  // ===== Constants =====
  const currency = "₹";
  const deliveryFee = 15;

  // ===== Helper: Safe LocalStorage Getter =====
  const loadFromStorage = (key, fallback) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  // ===== States =====
  const [products, setProducts] = useState(() => loadFromStorage("products", initialProducts));
  const [cartItems, setCartItems] = useState(() => loadFromStorage("cartItems", {}));
  const [userOrders, setUserOrders] = useState(() => loadFromStorage("userOrders", []));
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem("isAdmin") === "true");
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // ===== Product Management =====
  const removeProduct = (productId) => {
    setProducts((prev) => prev.filter((product) => product._id !== productId));
  };

  const addProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      _id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    setProducts((prev) => [...prev, productWithId]);
  };

  const resetProducts = () => {
    localStorage.removeItem("products");
    setProducts(initialProducts);
  };

  // ===== Cart Management =====
  const addToCart = (itemId, size) => {
    if (!itemId || !size) return;
    setCartItems((prev) => {
      const updated = { ...prev };
      if (!updated[itemId]) updated[itemId] = {};
      updated[itemId][size] = (updated[itemId][size] || 0) + 1;
      return updated;
    });
  };

  const getTotalCartItems = () => {
    return Object.values(cartItems).reduce(
      (total, sizes) => total + Object.values(sizes).reduce((sum, qty) => sum + qty, 0),
      0
    );
  };

  // ===== Orders =====
  const addOrder = (orderItems, formDetails, totalAmount) => {
    const newOrders = [];

    Object.entries(orderItems).forEach(([itemId, sizes]) => {
      const product = products.find((p) => p._id === itemId);
      if (!product) return;

      Object.entries(sizes).forEach(([size, quantity]) => {
        newOrders.push({
          productId: itemId,
          image: product.image[0],
          name: product.name,
          price: product.price,
          quantity,
          size,
          date: new Date().toLocaleDateString(),
          status: "Confirmed",
        });
      });
    });

    setUserOrders((prev) => [...newOrders, ...prev]);
    setCartItems({});
  };

  // ===== Effects: Save to LocalStorage =====
  useEffect(() => localStorage.setItem("products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("cartItems", JSON.stringify(cartItems)), [cartItems]);
  useEffect(() => localStorage.setItem("userOrders", JSON.stringify(userOrders)), [userOrders]);

  return (
    <ShopContext.Provider
      value={{
        products,
        currency,
        deliveryFee,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        cartItems,
        setCartItems,
        addToCart,
        getTotalCartItems,
        userOrders,
        addOrder,
        addProduct,
        removeProduct,
        resetProducts,
        isAdmin,
        setIsAdmin,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
