import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemList } from "../ItemList/ItemList";
import { getByCategory, getProducts } from "../../services/productsService";

export const ItemListContainer = () => {
  const { category } = useParams();
  const [result, setResult] = useState({
    category: undefined,
    products: [],
    error: null,
    loading: true,
  });

  useEffect(() => {
    let isActive = true;
    const request = category ? getByCategory(category) : getProducts();

    request
      .then((data) => {
        if (isActive) {
          setResult({ category, products: data, error: null, loading: false });
        }
      })
      .catch((error) => {
        if (isActive) {
          setResult({
            category,
            products: [],
            error: error.message,
            loading: false,
          });
        }
      });

    return () => {
      isActive = false;
    };
  }, [category]);

  if (result.category !== category || result.loading) {
    return <p>Cargando...</p>;
  }
  if (result.error) return <p>{result.error}</p>;

  return (
    <section>
      <h1>Productos</h1>
      <ItemList products={result.products} />
    </section>
  );
};