import { HomeView } from "@munin/ui";
import { WebScanForm } from "./_components/scan-form";

// Server Component: se renderiza en el servidor; solo el formulario es interactivo.
export default function Home() {
  return <HomeView scanForm={<WebScanForm />} />;
}
