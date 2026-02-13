import type { Metadata } from "next";
import "./globals.css";
import MaskCursor from "../components/MaskCursor";
import CartIndicator from "../components/CartIndicator";
import AuthModal from "../components/AuthModal";

export const metadata: Metadata = {
  metadataBase: new URL("https://cateringcoctel.cl"),
  title: {
    default: "Catering Coctel",
    template: "%s | Catering Coctel",
  },
  description:
    "Catering premium en Santiago con experiencias de autor, cristaleria fina y servicio boutique.",
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    title: "Catering Coctel",
    description:
      "Experiencias gastronomicas premium, cocteleria de autor y estaciones en vivo.",
    images: [
      {
        url: "/og/cover",
        width: 1200,
        height: 630,
        alt: "Catering Coctel - Experiencias de autor",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-stone-50">
        {children}
        <MaskCursor />
        <CartIndicator />
        <AuthModal />
      </body>
    </html>
  );
}
