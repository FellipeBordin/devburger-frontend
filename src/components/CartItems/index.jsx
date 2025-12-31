import { Button, Table } from '../index';
import { useCart } from '../../hooks/CartContext';
import { formatPrice } from '../../utils/formatprice';
import { ProductImage, ButtonGroup, Totalprice, TrashImg, EmptyCartMessage, } from './styles';
import TrashIcons from '../../assets/trash.svg'

export function CartItems() {
    const { cartProducts, decreaseProduct, increaseProduct, deleteProduct } = useCart();

    if (!cartProducts?.length) {
      
        return <EmptyCartMessage>Carrinho vazio</EmptyCartMessage>;
    }

    return (
        <Table.Root>
            <Table.Header>
                <Table.Tr>
                    <Table.Th></Table.Th>
                    <Table.Th>Itens</Table.Th>
                    <Table.Th>Preço</Table.Th>
                    <Table.Th>Quantidade</Table.Th>
                    <Table.Th>Total</Table.Th>
                    <Table.Th></Table.Th>
                </Table.Tr>
            </Table.Header>

            <Table.Body>
                {cartProducts.map((product) => (
                    <Table.Tr key={product.id}>
                        <Table.Td>
                            <ProductImage src={product.url} width={50} alt={product.name} />
                        </Table.Td>

                        <Table.Td>{product.name}</Table.Td>

                        <Table.Td>R$ {product.price.toFixed(2)}</Table.Td>

                        <Table.Td>
                            <ButtonGroup>
                                <button onClick={() => decreaseProduct(product.id)}>-</button>
                                {product.quantity}

                                <button onClick={() => increaseProduct(product.id)}>+</button>
                            </ButtonGroup>

                        </Table.Td>

                        <Table.Td>
                            <Totalprice>
                                R$ {formatPrice(product.price * product.quantity)}
                            </Totalprice>
                        </Table.Td>
                        <Table.Td>
                            <TrashImg src={TrashIcons}
                                alt="lixeira"
                                onClick={() => deleteProduct(product.id)} />
                        </Table.Td>
                    </Table.Tr>
                ))}
            </Table.Body>
        </Table.Root>
    );
}
