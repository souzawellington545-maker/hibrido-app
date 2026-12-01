import type {Metadata,Viewport} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Lanche da Praça | Peça online",description:"Seu lanche favorito, feito na hora. Peça pelo nosso cardápio digital.",applicationName:"Lanche da Praça",manifest:"/manifest.json"};
export const viewport:Viewport={themeColor:"#171714",width:"device-width",initialScale:1,maximumScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
