'use client';
import {create} from 'zustand';
import {persist,createJSONStorage} from 'zustand/middleware';
type ShopState={cart:number[];wishlist:number[];add:(id:number)=>void;remove:(id:number)=>void;toggleWish:(id:number)=>void;clearCart:()=>void};
export const useShopStore=create<ShopState>()(persist((set)=>({cart:[],wishlist:[],add:(id)=>set(s=>({cart:s.cart.includes(id)?s.cart:[...s.cart,id]})),remove:(id)=>set(s=>({cart:s.cart.filter(x=>x!==id)})),toggleWish:(id)=>set(s=>({wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]})),clearCart:()=>set({cart:[]})}),{name:'nova-shop',storage:createJSONStorage(()=>localStorage)}));
