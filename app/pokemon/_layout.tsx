import { Stack } from "expo-router";

export default function DetailsLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="[name]"
        options={{ headerShown: false, title: "Home" }}
      />
    </Stack>
  );
}
