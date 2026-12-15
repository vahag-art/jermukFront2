import * as lucide from "lucide-react";

export const icons = Object.fromEntries(
  Object.entries(lucide).map(([name, Component]) => [
    name.toLowerCase(),
    Component, // ✅ store the component itself
  ])
);