import { useState, useEffect } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };
  const removeFromCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (!exist) return null;
    if (exist) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty - 1 } : item
        )
      );
    }
  };
  return (
    <div stytle={{ padding: "20px" }}>
      <h2>Cart Items : {cart.length}</h2>
      <div style={{ gap: "20px", display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            style={{
              border: "2px solid #ddd",
              width: "200px",
              borderRadius: "15px",
              padding: "20px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ objectfit: "contain", height: "130px", width: "100%" }}
            />
            <h4>{product.title.slice(0, 25)}...</h4>
            <p>&#8377; {product.price}</p>
            <button onClick={() => addToCart(product)} className="button">
              +
            </button>
            <button onClick={() => removeFromCart(product)} className="button">
              -
            </button>
          </div>
        ))}
      </div>
      <br />
      <br />
      <hr />
      <h2>Cart Details</h2>
      {cart.length === 0 && <p>Cart is Empty</p>}
      {cart.map((item) => (
        <div key={item.id}>
          {item.title.slice(0, 20)} x {item.qty}
        </div>
      ))}
    </div>
  );
}
