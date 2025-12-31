import { api } from "../../services/api";
import { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Container, Title } from "./styles.js";
import { CardProduct } from "../CardProduct/index.jsx";
import { formatPrice } from "../../utils/formatprice.js";

export function OffersCarousel() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const { data } = await api.get("/products");

        const onlyOffers = data
          .filter((product) => product.offer)
          .map((product) => ({
            ...product,
            currencyValue: formatPrice(product.price),
          }));

        setOffers(onlyOffers);
      } catch (error) {
        console.error("Erro ao carregar ofertas:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1280 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1280, min: 690 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 690, min: 0 },
      items: 2,
    },
  };

  if (loading) {
    return (
      <Container>
        <Title>Ofertas do Dia</Title>
        <p style={{ textAlign: "center", marginTop: 20 }}>Carregando...</p>
      </Container>
    );
  }

  if (offers.length === 0) {
    return (
      <Container>
        <Title>Ofertas do Dia</Title>
        <p style={{ textAlign: "center", marginTop: 20 }}>
          Nenhuma oferta disponível no momento.
        </p>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Ofertas do Dia</Title>
      <Carousel
        responsive={responsive}
        infinite
        partialVisible={false}
        itemClass="carousel-item"
      >
        {offers.map((product) => (
          <CardProduct key={product.id} product={product} />
        ))}
      </Carousel>
    </Container>
  );
}
