import React from "react";
import { Helmet } from "react-helmet"; // 👈 Importamos Helmet
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { useCart } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute"; 

function App() {
  const { addToCart } = useCart();

  return (
    <>
      {/*  SEO y Meta */}
      <Helmet>
        <title>Mi Tienda - Catálogo de Productos</title>
        <meta
          name="description"
          content="Compra los mejores productos en línea, con envío rápido y seguro."
        />
        <meta
          name="keywords"
          content="tienda, productos, compra online, catálogo"
        />
      </Helmet>

      <div
        style={{
          maxWidth: 1000,
          margin: "24px auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
        }}
      >
        <div>
          <h1>Mi Tienda</h1>
          <ProductList onAdd={addToCart} />
        </div>

        <aside>
          {/* 🔒  */}
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        </aside>
      </div>
    </>
  );
}

export default App;

