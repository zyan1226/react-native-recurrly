import { sqlMigrations } from "@/db/init/dbInit";
import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  sqlMigrations();
  return <Stack screenOptions={{ headerShown: false }} />;
}
