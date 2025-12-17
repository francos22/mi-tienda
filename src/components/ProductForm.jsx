import { useState } from "react";

const ProductForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("El nombre es obligatorio");
      return;
    }

    if (price <= 0) {
      setError("El precio debe ser mayor a 0");
      return;
    }

    if (description.length < 10) {
      setError("La descripción debe tener al menos 10 caracteres");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://TU_URL_DE_MOCKAPI/products",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            price: Number(price),
            description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Error al crear el producto");
      }

      alert("Producto agregado correctamente ✔");

      setName("");
      setPrice("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
      <h2>Agregar producto</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button disabled={loading}>
        {loading ? "Guardando..." : "Agregar"}
      </button>
    </form>
  );
};

export default ProductForm;
