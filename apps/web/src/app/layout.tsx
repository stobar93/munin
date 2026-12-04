import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { palette } from "@munin/ui";
import { Providers } from "./providers";
import "./globals.css";

// La misma Bricolage Grotesque que usa la app móvil, servida desde el paquete de UI.
const display = localFont({
  src: [
    { path: "../../../../packages/ui/assets/fonts/BricolageGrotesque_700Bold.ttf", weight: "700" },
    { path: "../../../../packages/ui/assets/fonts/BricolageGrotesque_800ExtraBold.ttf", weight: "800" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Munin: ¿dónde están tus datos?",
  description:
    "Detecta dónde están tus datos personales en internet y solicita su eliminación (Habeas Data, Colombia).",
};

export const viewport: Viewport = { themeColor: palette.niebla };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={display.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
