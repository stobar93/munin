export * from "./components";
export { UIProvider } from "./provider";
export { tamaguiConfig } from "./tamagui.config";
export { palette } from "./theme";
export { motionPresets } from "./motion";
// Componentes grandes (pantallas/secciones) de solo presentación. Cada app los envuelve
// y conecta sus llamadas a la API en sus páginas (Next) o pantallas (Expo).
export { ScanForm, type ScanFormProps } from "./features/scan-form";
export { HomeView, type HomeViewProps } from "./features/home";
export { Hero } from "./features/hero";
export { HowItWorks } from "./features/how-it-works";
export { MuninLogo, MuninMark } from "./features/munin-mark";
// Re-exporta las primitivas de Tamagui para no depender de "tamagui" directamente en las apps.
export { Input, Label, ScrollView, Separator, Spinner, Text, XStack, YStack } from "tamagui";
