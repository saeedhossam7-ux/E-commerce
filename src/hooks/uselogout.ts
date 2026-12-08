
import { useDispatch } from "react-redux";
import { setAuth } from "../features/auth/store/auth.slice";
import { deleteToken } from "../features/auth/server/auth.action";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { removeAllProduct } from "../features/cart/store/cart.slice";
import { clearWishlistState } from "../features/wishlist/store/wishlist.store";


export default function uselogout() {
const dispatch = useDispatch();
const router = useRouter();

 const logout = () => {
    deleteToken()
      .then(() => {
        dispatch(setAuth({ isAuthentication: false, userInfo: null }));
        dispatch(removeAllProduct())
        dispatch(clearWishlistState())
        toast.success("Logged Out Successfully");
        router.push("/login");
        router.refresh();
      })
      .catch(() => {
        toast.error("Logout failed!");
      });
  };

return{logout}
}
