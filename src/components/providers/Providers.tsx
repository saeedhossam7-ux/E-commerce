'use client';
import { syncCartState } from "@/src/features/cart/store/cart.slice";
import { syncWishlistState } from "@/src/features/wishlist/store/wishlist.store";
import { AppStore, createStore, prelodedState } from "@/src/store/store";
import { ReactNode, useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { Bounce, ToastContainer } from "react-toastify";

type providersProps = {
    children: ReactNode
    preloadedState: prelodedState
}

export default function Providers({ children, preloadedState }: providersProps) {
    const storeRef = useRef<null | AppStore>(null);
    if (!storeRef.current) {
        storeRef.current = createStore(preloadedState)
    }
    useEffect(() => {
        if (storeRef.current) {
            storeRef.current.dispatch(syncWishlistState(preloadedState.wishlist));
        }
    }, [preloadedState.wishlist]);
    useEffect(() => {
        if (storeRef.current) {
            storeRef.current.dispatch(syncCartState(preloadedState.cart));
        }
    }, [preloadedState.cart]);

    return <>
        <Provider store={storeRef.current}>
            {children}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />

        </Provider>
    </>
}