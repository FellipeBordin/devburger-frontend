import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/CartContext";
import { api } from "../../services/api";
import { formatPrice } from "../../utils/formatprice";
import { Button } from "../Button";
import { Container } from "./styles";

export function CartResume() {
  const [finalPrice, setFinalprice] = useState(0);
  const [deliveryTax] = useState(500);
  const navigate = useNavigate();
  const { cartProducts, clearCart } = useCart();

  useEffect(() => {
    const sumAllItems = cartProducts.reduce((acc, current) => acc + current.price * current.quantity, 0);
    setFinalprice(sumAllItems);
  }, [cartProducts]);

  const submitOrder = async () => {
    if (!cartProducts || cartProducts.length === 0) {
      toast.error("Seu carrinho está vazio!");
      return;
    }

    const products = cartProducts.map(product => ({
      id: product.id,
      price: Number(product.price),
      quantity: Number(product.quantity),
    }));

    try {
      const { data } = await api.post("/create-payment-intent", { products });

      if (!data.clientSecret) {
        throw new Error("clientSecret não retornado do backend");
      }

      navigate("/checkout", {
        state: { clientSecret: data.clientSecret, products },
      });
    } catch (error) {
      toast.error("Erro ao iniciar pagamento. Tente novamente!", { position: "top-right" });
    }
  };

  return (
    <div>
      <Container>
        <div className="container-to">
          <h2 className="title">Resumo do Pedido</h2>
          <p className="items">Itens</p>
          <p className="items-price">{formatPrice(finalPrice)}</p>
          <p className="delivery-tax">Taxa de Entrega</p>
          <p className="delivery-tax-price">{formatPrice(deliveryTax)}</p>
        </div>

        <div className="container-bottom">
          <p className="total">Total</p>
          <p className="price">{formatPrice(finalPrice + deliveryTax)}</p>
        </div>
      </Container>
      <Button onClick={submitOrder}>Finalizar Pedido</Button>
    </div>
  );
}
