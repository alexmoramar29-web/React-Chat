import { DarkTheme, DefaultTheme } from "@react-navigation/native";

const myFonts = {
  regular: { fontFamily: "SpaceMono", fontWeight: "400", color: "black"},
  medium: { fontFamily: "SpaceMono", fontWeight: "500", color: "black"},
  bold: { fontFamily: "SpaceMono", fontWeight: "700", color: "black"},
  heavy: { fontFamily: "SpaceMono", fontWeight: "800", color: "black"},
} as const;

export const lightTheme = {...DefaultTheme, fonts: {...DefaultTheme.fonts, ...myFonts}};

export const darkTheme = {...DarkTheme, fonts: {...DarkTheme.fonts, ...myFonts}};
