import type { Preview } from "@storybook/react";
import "../src/styles/global.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "brand",
      values: [
        { name: "brand", value: "#e4e2db" },
        { name: "surface", value: "#ffffff" },
        { name: "primary", value: "#24465c" },
      ],
    },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
};

export default preview;
