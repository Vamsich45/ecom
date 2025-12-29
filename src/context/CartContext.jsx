import { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useAuth();

    // Load cart from LocalStorage initially or Firestore if user exists
    useEffect(() => {
        if (!user) {
            const storedCart = localStorage.getItem('shopkart_cart');
            if (storedCart) {
                try {
                    setCartItems(JSON.parse(storedCart));
                } catch (e) {
                    console.error("Failed to parse local cart", e);
                }
            }
        } else {
            // Sync with Firestore
            const cartRef = doc(db, 'carts', user.uid);
            const unsubscribe = onSnapshot(cartRef, (docSnap) => {
                if (docSnap.exists()) {
                    setCartItems(docSnap.data().items || []);
                } else {
                    setCartItems([]);
                }
            }, (error) => {
                console.error("Firestore Cart Sync Error (Falling back to local):", error.message);
                // If Firestore fails, load from local storage to keep the app working
                const storedCart = localStorage.getItem('shopkart_cart');
                if (storedCart) {
                    try {
                        setCartItems(JSON.parse(storedCart));
                    } catch (e) { }
                }
            });
            return () => unsubscribe();
        }
    }, [user]);

    // Persist local cart to LocalStorage
    useEffect(() => {
        if (!user) {
            localStorage.setItem('shopkart_cart', JSON.stringify(cartItems));
        }
    }, [cartItems, user]);

    const updateFirestoreCart = async (newItems) => {
        if (user) {
            try {
                const cartRef = doc(db, 'carts', user.uid);
                await setDoc(cartRef, { items: newItems });
            } catch (error) {
                console.error("Error updating Firestore cart:", error);
            }
        }
    };

    const addToCart = async (product) => {
        const updatedItems = [...cartItems];
        const existingIndex = updatedItems.findIndex(item => item.id === product.id);

        if (existingIndex > -1) {
            updatedItems[existingIndex] = {
                ...updatedItems[existingIndex],
                quantity: updatedItems[existingIndex].quantity + 1
            };
        } else {
            updatedItems.push({ ...product, quantity: 1 });
        }

        setCartItems(updatedItems);
        if (user) await updateFirestoreCart(updatedItems);
    };

    const removeFromCart = async (id) => {
        const updatedItems = cartItems.filter(item => item.id !== id);
        setCartItems(updatedItems);
        if (user) await updateFirestoreCart(updatedItems);
    };

    const updateQuantity = async (id, delta) => {
        const updatedItems = cartItems.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        });
        setCartItems(updatedItems);
        if (user) await updateFirestoreCart(updatedItems);
    };

    const clearCart = async () => {
        setCartItems([]);
        if (user) await updateFirestoreCart([]);
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const getCartTotal = () => {
        return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            getCartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};
