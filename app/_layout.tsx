import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { ActivityIndicator } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "appFont": require("../assets/fonts/Roboto_Condensed-Regular.ttf"),
    "appFontBold": require("../assets/fonts/Roboto_SemiCondensed-Bold.ttf"),
    "appFontItalic": require("../assets/fonts/Roboto_SemiCondensed-Italic.ttf"),
    "appFontBoldItalic": require("../assets/fonts/Roboto_SemiCondensed-Medium.ttf"),
  });

  if (!fontsLoaded) {
    return <ActivityIndicator/>;
  }
  return <Stack />;
}
