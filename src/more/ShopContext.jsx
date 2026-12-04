import { createContext, useContext, useState } from "react";

// Context lets a component hand data to everything beneath it, however deep,
// without each layer in between passing it along as props ("prop drilling").
//
// The value given here is the default. A component reading the context with
// no provider above it gets this, so it still works, and so do editor hints.
export const ShopContext = createContext({
  products: [],
  cartItems: [],
  addToCart: () => {},
});

const products = [
  { id: 1, name: "Boerewors" },
  { id: 2, name: "Braai tongs" },
];

// The provider. Whatever is put in `value` is what useContext returns below.
export function Shop({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (product) => setCartItems([...cartItems, product]);

  return <ShopContext value={{ products, cartItems, addToCart }}>{children}</ShopContext>;
}

// Header takes no props and passes none on. It does not know about the cart.
export function Header() {
  return (
    <header>
      <nav>
        <Links />
      </nav>
    </header>
  );
}

// Two levels down, Links reads the cart straight from the context.
function Links() {
  const { cartItems } = useContext(ShopContext);
  return <p>Cart: {cartItems.length}</p>;
}

export function ProductList() {
  const { products, addToCart } = useContext(ShopContext);
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name}{" "}
          <button type="button" onClick={() => addToCart(product)}>
            Add {product.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
