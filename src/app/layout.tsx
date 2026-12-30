import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "RAVEN | رافن — كل ما تحتاجه في مكان واحد", description: "رافن، سوقك الإلكتروني متعدد المتاجر. اكتشف العطور والأزياء والجمال والإلكترونيات في مكان واحد.", applicationName: "RAVEN" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
