import { Children } from "react";
import { UserProvider } from "./UserContext";
import { CartProvider } from "./CartContext";

const appProviders = ({ children }) => {
    return (
        <UserProvider>
            <CartProvider>{children}</CartProvider>   
     </UserProvider>
    );
};

export default appProviders;