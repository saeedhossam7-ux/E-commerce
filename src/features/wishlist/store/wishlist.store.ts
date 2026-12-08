import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistProduct, WishlistResponse } from "../types/wishlist.type";

export interface WishlistState {
  count: number;
  data: WishlistProduct[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WishlistState = {
  count: 0,
  data: [],
  isLoading: false,
  error: null,
};

const wishlListSlice = createSlice({
  name: "wishList",
  initialState,
  reducers: {
    setWishlistInfo: function (state, action: PayloadAction<WishlistResponse>) {
      state.data = action.payload.data;
      state.count = action.payload.count;
      
    },
    syncWishlistState: function (state, action: PayloadAction<WishlistState>) {
    state.data = action.payload.data;
    state.count = action.payload.count;
    state.isLoading = action.payload.isLoading;
    state.error = action.payload.error;
  },
  clearWishlistState: function (state) {
  state.data = [];
  state.count = 0;
  state.isLoading = false;
  state.error = null;
},
  },
});

export const wishlistReducer = wishlListSlice.reducer;
export const { setWishlistInfo ,syncWishlistState, clearWishlistState } = wishlListSlice.actions;
