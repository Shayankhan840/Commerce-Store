import { createContext, useState, useEffect } from "react";
// 1. Context create (box ban gaya)
export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(() => {
        const storedCart = localStorage.getItem("cart");
        return storedCart ? JSON.parse(storedCart) : [];
    });


    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])

    const addToCart = (product) => {

        setCart((prev) => [
            ...prev,
            {
                ...product,
                time: new Date().toLocaleString(),
            },
        ]);
    };


    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <CartContext.Provider
            value={{ cart, setCart, addToCart, removeFromCart }}
        >
            {children}
        </CartContext.Provider>
    );
};