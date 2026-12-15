 "use client";import {ReactNode} from "react";import {StoreProvider} from "./StoreProvider";import Header from "./Header";import Footer from "./Footer";
export default function ClientShell({children}:{children:ReactNode}){return <StoreProvider><Header/><main>{children}</main><Footer/></StoreProvider>}
