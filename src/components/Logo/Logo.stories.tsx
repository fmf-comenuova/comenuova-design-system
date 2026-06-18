import type { Meta, StoryObj } from "@storybook/react";
import { Logo } from "./Logo";

const meta: Meta<typeof Logo> = {
  title: "Brand/Logo",
  component: Logo,
  args: { variant: "wordmark", color: "primary", height: 64 },
  argTypes: {
    variant: { control: "inline-radio", options: ["wordmark", "monogram"] },
    color: {
      control: "inline-radio",
      options: ["primary", "secondary", "black", "white", "current"],
    },
    height: { control: { type: "range", min: 16, max: 200, step: 4 } },
  },
};
export default meta;
type Story = StoryObj<typeof Logo>;

export const Wordmark: Story = {};

export const Monogram: Story = { args: { variant: "monogram", height: 96 } };

export const OnPrimary: Story = {
  args: { color: "white", height: 72 },
  parameters: { backgrounds: { default: "primary" } },
};

export const Palette: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap" }}>
      <Logo color="primary" height={56} />
      <Logo color="secondary" height={56} />
      <Logo color="black" height={56} />
      <Logo variant="monogram" color="primary" height={72} />
      <Logo variant="monogram" color="secondary" height={72} />
    </div>
  ),
};
