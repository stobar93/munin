import type { Metadata } from "next";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Munin · ¿Dónde están tus datos?",
  description:
    "Detecta dónde están tus datos personales en internet y solicita su eliminación (Habeas Data, Colombia).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body style={{ margin: 0, minHeight: "100vh" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
