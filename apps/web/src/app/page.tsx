import { Body, Screen, Subtitle, Title } from "@munin/ui";
import { WebScanForm } from "./_components/scan-form";

// Server Component: se renderiza en el servidor; solo el formulario es interactivo.
export default function Home() {
  return (
    <Screen>
      <Title>Munin</Title>
      <Subtitle>¿Dónde están tus datos personales en internet?</Subtitle>
      <Body>
        Busca por correo, teléfono o cédula. Te mostramos dónde aparecen y te ayudamos a pedir
        su eliminación según la Ley 1581 de 2012 (Habeas Data).
      </Body>
      <WebScanForm />
    </Screen>
  );
}
