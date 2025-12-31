
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import '../CheckoutForm/styles.css'
import {
  PaymentElement,
  useStripe,
  useElements
} from "@stripe/react-stripe-js";
import { toast } from "react-toastify";
import { useCart } from "../../hooks/CartContext";
import { api } from "../../services/api";

export function CheckoutForm() {
  const { cartProducts, clearCart } = useCart();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const {
    state: { dpmCheckerLink },
  } = useLocation();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      console.error('Stripe Elements com falha, tente novamente mais tarde.');
      return;
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setMessage(error.message);
      toast.error(error.message);
      setIsLoading(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === "succeeded") {
      try {
        const products = cartProducts.map(product => ({
          id: product.id,
          price: product.price,
          quantity: product.quantity,
        }));

        const { status } = await api.post(
          '/orders',
          { products },
          { validateStatus: () => true }
        );

        if (status === 200 || status === 201) {
          toast.success("Pagamento realizado com sucesso!", { position: "top-right" });

          setTimeout(() => {
            navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);
            clearCart();
          }, 3000);
          
        } else if (status === 409) {
          toast.error("Erro ao processar pedido: Conflito detectado.");
        } else {
          toast.error("Erro ao processar pedido. Tente novamente!");
        }

      } catch (error) {
        toast.error("Erro ao processar pedido. Tente novamente!");
      }
    }

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: "tabs",
  };

  return (
    <div className="container">
      <form id="payment-form" onSubmit={handleSubmit}>
        <PaymentElement id="payment-element" options={paymentElementOptions} />

        <button
          disabled={isLoading || !stripe || !elements}
          id="submit"
          className="button"
        >
          <span id="button-text">
            {isLoading ? (
              <div className="spinner" id="spinner"></div>
            ) : "Pagar agora"}
          </span>
        </button>

        {message && <div id="payment-message">{message}</div>}
      </form>
    </div>
  );
}