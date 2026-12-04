export * from "./components";
export { UIProvider } from "./provider";
export { tamaguiConfig } from "./tamagui.config";
// Componentes grandes (pantallas/secciones) de solo presentación. Cada app los envuelve
// y conecta sus llamadas a la API en sus páginas (Next) o pantallas (Expo).
export { ScanForm, type ScanFormProps } from "./features/scan-form";
// Re-exporta las primitivas de Tamagui para no depender de "tamagui" directamente en las apps.
export { Input, Label, Separator, Spinner, Text, XStack, YStack } from "tamagui";
