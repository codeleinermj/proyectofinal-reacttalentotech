import "./ProductFormContainer.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../utils/validateProduct";
import { createProduct } from "../../services/productsServices";

export const ProductFormContainer = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);

    // Validaciones
    const newErrors = validateProduct(product);
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      setLoading(false);
      return; // Si hay errores, no seguimos
    }

    try {
      const productData = {
        ...product,
        price: Number(product.price),
      };

      const id = await createProduct(productData);

      // Reset
      setProduct({
        name: "",
        price: "",
        category: "",
        description: "",
        image: "",
      });

      navigate(`/admin/products/success/${id}`, { replace: true });

    } catch (err) {
      setError({ general: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductFormUI
      product={product}
      errors={error}
      loading={loading}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
};