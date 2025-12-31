import { Elements } from "@stripe/react-stripe-js";
import stripePromise from "../../config/stripeConfig";
import { CheckoutForm } from "../../components/checkoutForm";
import { useLocation } from "react-router-dom";

export function Checkout() {
  const { state: { clientSecret } = {} } = useLocation();

  if (!clientSecret) {
    return <div>Erro: clientSecret não encontrado. Volte ao carrinho e tente novamente.</div>;
  }

  const options = {
    clientSecret,
    appearance: { theme: "stripe" },
  }; 

  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm />
    </Elements>
  );
}
