import { useState } from "react";
import "./index.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Stylish Shirt",
      price: 999,
      image: "https://m.media-amazon.com/images/I/6103Wp5QZRL._SX679_.jpg",
    },
    {
      id: 2,
      name: "Running Shoes",
      price: 1999,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRafqe_E30Bw_hFcC7yTncn_D2hRiMHjMoZsRoG2yWQCXUigqlbFIfqYYC0vkd8uMW6v4mV1PECR_DnERXvFGWCVSWZXX5IpOKco7nyqjhbidDxCSu5I8su",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 2499,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQavlalCUdeU6x8S5pWko-0UfGi_tK0W1LtPQ&s",
    },
    {
      id: 4,
      name: "Backpack",
      price: 1499,
      image: "https://genietravel.com/cdn/shop/files/13_c457f37a-da03-4025-bc90-0e405b21b44b_1500x.jpg?v=1720518555",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const itemExists = cart.find((item) => item.id === product.id);
    if (itemExists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <nav className="navbar">
        <h2>MyStore 🛍</h2>
        <div>Cart Items: {cart.length}</div>
      </nav>

      <div className="container">
        <h1 className="title">Products</h1>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h2>Shopping Cart 🛒</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <span>
                  {item.name} - ₹{item.price} × {item.quantity}
                </span>

                <div>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <button onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}

          <h3>Total: ₹{total}</h3>
        </div>
      </div>
    </div>
  );
}

export default App;