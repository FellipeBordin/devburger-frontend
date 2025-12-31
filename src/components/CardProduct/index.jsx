import CartButton from "../CartButton"
import { CardImage, Container } from "./styles"
import { formatPrice } from "../../utils/formatprice"
import {useCart} from "../../hooks/CartContext"


export function CardProduct({ product }) {
    const { putProductInCart } = useCart();
    
    
    return (
        <Container>
            <CardImage src={product.url} alt={product.name} />
            <div>
                <p>{product.name}</p>
                <strong>{formatPrice(product.price)}</strong>
            </div>
            <CartButton onClick={() => putProductInCart(product)}></CartButton>
        </Container>
    )
}