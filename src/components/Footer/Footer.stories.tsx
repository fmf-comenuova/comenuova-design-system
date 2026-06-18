import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";

const meta: Meta<typeof Footer> = {
  title: "Layout/Footer",
  component: Footer,
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {
  args: {
    columns: [
      { title: "studio", links: [{ label: "chi siamo" }, { label: "progetti" }, { label: "lavora con noi" }] },
      { title: "contatti", links: [{ label: "info@comenuova.com" }, { label: "+39 0777 889911" }] },
      { title: "social", links: [{ label: "instagram" }, { label: "linkedin" }] },
    ],
    legal: "© comenuova srl — P.IVA IT12345678900000 — comenuova.com",
  },
};
