import { useContext, createContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProducts, setCartProducts] = useState([]);

 
  // Adiciona ou incrementa produto no carrinho
  const putProductInCart = (product) => {
    const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id);

    let newProductsInCart = [];

    if (cartIndex >= 0) {
      // 🔧 Cria novo array, não muta o original
      newProductsInCart = cartProducts.map((prd, index) =>
        index === cartIndex
          ? { ...prd, quantity: prd.quantity + 1 }
          : prd
      );
    } else {
      newProductsInCart = [...cartProducts, { ...product, quantity: 1 }];
    }

    setCartProducts(newProductsInCart);
    updateLocalStorage(newProductsInCart);
  };

  const clearCart = () => {
    setCartProducts([]);
    updateLocalStorage([]);
  };

  const deleteProduct = (productId) => {
    const newCart = cartProducts.filter((prd) => prd.id !== productId);
    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  const increaseProduct = (productId) => {
    const newCart = cartProducts.map((prd) =>
      prd.id === productId ? { ...prd, quantity: prd.quantity + 1 } : prd
    );
    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  const decreaseProduct = (productId) => {
    const product = cartProducts.find((prd) => prd.id === productId);

    if (!product) return;

    if (product.quantity > 1) {
      const newCart = cartProducts.map((prd) =>
        prd.id === productId
          ? { ...prd, quantity: prd.quantity - 1 }
          : prd
      );
      setCartProducts(newCart);
      updateLocalStorage(newCart);
    } else {
      deleteProduct(productId);
    }
  };

  const updateLocalStorage = (products) => {
    localStorage.setItem("devburger:cartInfo", JSON.stringify(products));
  };

  // 🔄 Carrega o carrinho salvo no localStorage
  useEffect(() => {
    const clientCartData = localStorage.getItem("devburger:cartInfo");
    if (clientCartData) {
      setCartProducts(JSON.parse(clientCartData));
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartProducts,
        putProductInCart,
        clearCart,
        deleteProduct,
        increaseProduct,
        decreaseProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
