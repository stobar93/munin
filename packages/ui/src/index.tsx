export * from "./components";
export { UIProvider } from "./provider";
export { tamaguiConfig } from "./tamagui.config";
// Re-exporta las primitivas de Tamagui para no depender de "tamagui" directamente en las apps.
export { Input, Label, Separator, Spinner, Text, XStack, YStack } from "tamagui";
