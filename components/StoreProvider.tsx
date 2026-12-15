 "use client";
import {createContext,useContext,useEffect,useMemo,useState,ReactNode} from "react";
import {Product,products} from "@/lib/store";
type CartItem={id:string;qty:number};
type Store={cart:CartItem[];wishlist:string[];add:(id:string)=>void;remove:(id:string)=>void;qty:(id:string,n:number)=>void;toggleWish:(id:string)=>void;count:number;total:number;orders:any[];placeOrder:(data:any)=>void};
const C=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}){
 const [cart,setCart]=useState<CartItem[]>([]),[wishlist,setWishlist]=useState<string[]>([]),[orders,setOrders]=useState<any[]>([]);
 useEffect(()=>{try{setCart(JSON.parse(localStorage.getItem("ns-cart")||"[]"));setWishlist(JSON.parse(localStorage.getItem("ns-wish")||"[]"));setOrders(JSON.parse(localStorage.getItem("ns-orders")||"[]"));}catch{}},[]);
 useEffect(()=>{localStorage.setItem("ns-cart",JSON.stringify(cart))},[cart]);
 useEffect(()=>{localStorage.setItem("ns-wish",JSON.stringify(wishlist))},[wishlist]);
 useEffect(()=>{localStorage.setItem("ns-orders",JSON.stringify(orders))},[orders]);
 const add=(id:string)=>setCart(c=>{const x=c.find(i=>i.id===id);return x?c.map(i=>i.id===id?{...i,qty:i.qty+1}:i):[...c,{id,qty:1}]});
 const remove=(id:string)=>setCart(c=>c.filter(i=>i.id!==id));
 const qty=(id:string,n:number)=>setCart(c=>n<1?c.filter(i=>i.id!==id):c.map(i=>i.id===id?{...i,qty:n}:i));
 const toggleWish=(id:string)=>setWishlist(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
 const count=cart.reduce((a,b)=>a+b.qty,0),total=cart.reduce((a,b)=>a+(products.find(p=>p.id===b.id)?.price||0)*b.qty,0);
 const placeOrder=(data:any)=>{setOrders(o=>[{id:"NS"+Date.now().toString().slice(-7),date:new Date().toLocaleDateString(),items:cart.reduce((a,b)=>a+b.qty,0),total,...data},...o]);setCart([])};
 const value=useMemo(()=>({cart,wishlist,add,remove,qty,toggleWish,count,total,orders,placeOrder}),[cart,wishlist,count,total,orders]);
 return <C.Provider value={value}>{children}</C.Provider>;
}
export const useStore=()=>{const v=useContext(C);if(!v)throw new Error("StoreProvider missing");return v};
