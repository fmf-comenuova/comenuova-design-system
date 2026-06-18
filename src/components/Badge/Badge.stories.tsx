import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "nuovo", tone: "primary", variant: "soft" },
  argTypes: {
    tone: { control: "inline-radio", options: ["primary", "secondary", "neutral", "success", "danger"] },
    variant: { control: "inline-radio", options: ["solid", "soft"] },
  },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {(["primary", "secondary", "neutral", "success", "danger"] as const).map((t) => (
        <Badge key={`soft-${t}`} tone={t} variant="soft">{t}</Badge>
      ))}
      {(["primary", "secondary", "neutral", "success", "danger"] as const).map((t) => (
        <Badge key={`solid-${t}`} tone={t} variant="solid">{t}</Badge>
      ))}
    </div>
  ),
};
