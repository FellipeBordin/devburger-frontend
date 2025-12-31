import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Container,
  Banner,
  CategoryMenu,
  ProductsContainer,
  CategoryButton,
} from "./styles";
import { api } from "../../services/api";
import { formatPrice } from "../../utils/formatprice";
import { CardProduct } from "../../components/CardProduct";

export function Menu() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 Botão de voltar para home
  function handleGoHome() {
    navigate("/");
  }

  // 🔹 Carregar categorias e produtos da API
  useEffect(() => {
    async function loadData() {
      try {
        const [{ data: catData }, { data: prodData }] = await Promise.all([
          api.get("/categories"),
          api.get("/products"),
        ]);

        const formattedCategories = [{ id: 0, name: "Todas" }, ...catData];
        setCategories(formattedCategories);

        const formattedProducts = prodData.map((product) => ({
          ...product,
          currencyValue: formatPrice(product.price),
        }));

        setProducts(formattedProducts);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      }
    }

    loadData();
  }, []);

  // 🔹 Atualiza produtos filtrados conforme a categoria ativa
  useEffect(() => {
    if (activeCategory === 0) {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (product) => product.category?.id === activeCategory
        )
      );
    }
  }, [products, activeCategory]);

  // 🔹 Atualiza categoria ativa com base na URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = Number(params.get("categoria"));
    setActiveCategory(categoryParam || 0);
  }, [location.search]);

  // 🔹 Clique na categoria
  function handleCategoryClick(categoryId) {
    setActiveCategory(categoryId);
    navigate({
      pathname: "/cardapio",
      search: categoryId === 0 ? "" : `?categoria=${categoryId}`,
    });
  }

  return (
    <Container>
      <button onClick={handleGoHome}>Voltar</button>

      <Banner>
        <h1>
          O MELHOR
          <br />
          HAMBÚRGUER
          <br />
          ESTÁ AQUI!
          <span>Esse cardápio está irresistível!</span>
        </h1>
      </Banner>

      <CategoryMenu>
        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            $isActive={activeCategory === category.id}
          >
            {category.name}
          </CategoryButton>
        ))}
      </CategoryMenu>

      <ProductsContainer>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <CardProduct product={product} key={product.id} />
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            Nenhum produto encontrado nesta categoria.
          </p>
        )}
      </ProductsContainer>
    </Container>
  );
}
