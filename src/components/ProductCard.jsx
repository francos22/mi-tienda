import React from "react";
import { CardWrapper } from "./StyledProductCard";
import { FaCartPlus } from "react-icons/fa"; 

export default function ProductCard({ product, onAdd }) {
  return (
    <CardWrapper>
      <h3>{product.name}</h3>

      <p style={{ margin: "6px 0" }}>
        {product.description}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <strong>${product.price}</strong>

        <button
          className="btn btn-primary btn-sm"
          onClick={() => onAdd(product)}
          aria-label={`Agregar ${product.name} al carrito`}
        >
          <FaCartPlus className="me-1" /> Agregar
        </button>
      </div>
    </CardWrapper>
  );
}
