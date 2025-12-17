import React, { useContext, useState } from "react";
import ProductCard from "./ProductCard";
import { ProductContext } from "../context/ProductContext";
import ConfirmModal from "./ConfirmModal";
import { toast } from "react-toastify";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function ProductList({ onAdd }) {
  const { products, loading, error, deleteProduct } = useContext(ProductContext);

  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6; // Cantidad de productos por página

  const handleDelete = () => {
    deleteProduct(productToDelete.id);
    toast.success("Producto eliminado");
    setProductToDelete(null);
  };

  // 🔹 Filtrado por búsqueda
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // 🔹 Paginación
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (products.length === 0) return <p>No hay productos disponibles.</p>;

  return (
    <>
      {/*  Barra de búsqueda */}
      <div className="container mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar producto por nombre o categoría..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); 
          }}
          aria-label="Buscar productos"
        />
      </div>

      <div className="container">
        <div className="row">
          {currentProducts.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-md-4 mb-4">
              <ProductCard product={p} onAdd={onAdd} />

              {/* BOTONES CRUD */}
              <div className="d-flex gap-2 mt-2">
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => setEditingProduct(p)}
                  aria-label={`Editar ${p.name}`}
                >
                  <FaEdit className="me-1" /> Editar
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setProductToDelete(p)}
                  aria-label={`Eliminar ${p.name}`}
                >
                  <FaTrash className="me-1" /> Eliminar
                </button>
              </div>
            </div>
          ))}

          {/* 🔹 Mostrar mensaje si no hay coincidencias */}
          {filteredProducts.length === 0 && (
            <p>No se encontraron productos que coincidan con la búsqueda.</p>
          )}
        </div>

        {/* Paginador */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center gap-2 my-3">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Anterior
            </button>

            <span className="align-self-center">
              Página {currentPage} de {totalPages}
            </span>

            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Siguiente
            </button>
          </div>
        )}
      </div>

      {/* MODAL DE CONFIRMACIÓN */}
      {productToDelete && (
        <ConfirmModal
          message={`¿Eliminar "${productToDelete.name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </>
  );
}
