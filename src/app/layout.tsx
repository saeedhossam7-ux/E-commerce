import { ReactNode } from "react";
import type { Metadata } from "next";
import "../styles/globals.css";
import Footer from "../components/shared/Footer";
import "../lib/Fontawesome";
import Providers from "../components/providers/Providers";
import { verifyToken } from "../features/auth/server/auth.action";
import { getToCart } from "../features/cart/server/cart.action";
import { CartState } from "../features/cart/store/cart.slice";
import Navbar from "../components/shared/Navbar";
import { getLoggedUserWishlist } from "../features/wishlist/server/wishlist.action";
import { WishlistState } from "../features/wishlist/store/wishlist.store";
import Provider from "../components/providers/ThemeProvider";
import icon from "../assets/images/mini-logo.png";

export const metadata: Metadata = {
  title: "Fresh Cart",
  description: "Fresh Cart is an online shopping platform that offers a wide range of products, including groceries, electronics, fashion, and more. Enjoy a seamless shopping experience with our user-friendly interface and secure checkout process.",
  icons: {
    icon: icon.src
  },
};


let cartState: CartState = {
  cartId: null,
  numOfCartItems: 0,
  products: [],
  totalCartPrice: 0,
  isLoading: false,
  error: null,
};

let wishlistState: WishlistState = {
  data: [],
  count: 0,
  isLoading: false,
  error: null,
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const valueAuth = await verifyToken();  
  if (valueAuth.isAuthentication) {
    try {
      const cartResponse = await getToCart();
      const wishlistResponse = await getLoggedUserWishlist();
      cartState = {
        cartId: cartResponse.cartId,
        numOfCartItems: cartResponse.numOfCartItems,
        products: cartResponse.data.products,
        totalCartPrice: cartResponse.data.totalCartPrice,
        isLoading: false,
        error: null,
      };
      wishlistState = {
        data: wishlistResponse.data,
        count: wishlistResponse.count,
        isLoading: false,
        error: null,
      };
    } catch (error) {
      cartState = {
        cartId: null,
        numOfCartItems: 0,
        products: [],
        totalCartPrice: 0,
        isLoading: false,
        error: null,
      };
      wishlistState = {
        data: [],
        count: 0,
        isLoading: false,
        error: null,
      };
    }
  }


  return (
    <html lang="en" >
      <body className="bg-white text-black dark:bg-gray-950 dark:text-white">
        <Providers
          preloadedState={{
            auth: valueAuth,
            cart: cartState,
            wishlist: wishlistState,
          }}
        >
          <Provider>
            <Navbar />
            {children}
            <Footer />
          </Provider>
        </Providers>
      </body>
    </html>
  );
}
