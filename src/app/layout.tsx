import type {Metadata,Viewport} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Lanchonete do Bairro | Pedidos online",description:"Cardápio do dia, pedidos, painel da dona e entregas.",applicationName:"Lanchonete do Bairro",manifest:"/manifest.json"};
export const viewport:Viewport={themeColor:"#174d3b",width:"device-width",initialScale:1,maximumScale:5};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
