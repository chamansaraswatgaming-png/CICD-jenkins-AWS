export type Product = {id:string;name:string;category:string;price:number;oldPrice:number;rating:number;badge:string;description:string;emoji:string;stock:number};
export const products:Product[] = [
{id:"p1",name:"Aero Wireless Headphones",category:"Electronics",price:2499,oldPrice:3499,rating:4.8,badge:"Bestseller",description:"Immersive sound, soft ear cushions and up to 30 hours of battery life.",emoji:"🎧",stock:18},
{id:"p2",name:"Pulse Smart Watch",category:"Electronics",price:3299,oldPrice:4499,rating:4.6,badge:"New",description:"Track your activity, sleep and notifications with a bright everyday display.",emoji:"⌚",stock:12},
{id:"p3",name:"Everyday Backpack",category:"Accessories",price:1299,oldPrice:1799,rating:4.5,badge:"Popular",description:"A durable, water-resistant backpack with a padded laptop compartment.",emoji:"🎒",stock:25},
{id:"p4",name:"Minimal Sneakers",category:"Fashion",price:2199,oldPrice:2999,rating:4.7,badge:"Sale",description:"Lightweight everyday sneakers with a comfortable cushioned sole.",emoji:"👟",stock:9},
{id:"p5",name:"Ceramic Coffee Set",category:"Home",price:899,oldPrice:1199,rating:4.4,badge:"",description:"A clean, modern ceramic cup set for slow mornings and coffee breaks.",emoji:"☕",stock:30},
{id:"p6",name:"Desk Lamp Pro",category:"Home",price:1599,oldPrice:1999,rating:4.6,badge:"Staff pick",description:"Adjustable warm and cool lighting for focused work and reading.",emoji:"💡",stock:14},
{id:"p7",name:"Urban Sunglasses",category:"Fashion",price:999,oldPrice:1499,rating:4.3,badge:"Sale",description:"Classic lightweight frames with UV-protective lenses.",emoji:"🕶️",stock:20},
{id:"p8",name:"Travel Bottle",category:"Accessories",price:699,oldPrice:899,rating:4.5,badge:"",description:"Insulated stainless-steel bottle that keeps drinks cold or hot.",emoji:"🧴",stock:40},
{id:"p9",name:"Mechanical Keyboard",category:"Electronics",price:3899,oldPrice:4999,rating:4.9,badge:"Top rated",description:"Tactile keys, compact layout and a sturdy frame for daily typing.",emoji:"⌨️",stock:7},
{id:"p10",name:"Soft Throw Blanket",category:"Home",price:1199,oldPrice:1599,rating:4.5,badge:"Cozy pick",description:"A soft textured throw to make your room feel warmer and calmer.",emoji:"🧶",stock:16},
{id:"p11",name:"Classic Hoodie",category:"Fashion",price:1499,oldPrice:1999,rating:4.6,badge:"",description:"A relaxed-fit cotton blend hoodie for everyday layering.",emoji:"🧥",stock:22},
{id:"p12",name:"Portable Speaker",category:"Electronics",price:1799,oldPrice:2399,rating:4.7,badge:"Popular",description:"A compact Bluetooth speaker with punchy sound and easy controls.",emoji:"🔊",stock:11}
];
export const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
