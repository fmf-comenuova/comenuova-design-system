import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";
import { Button } from "../Button/Button";

const links = [
  { label: "progetti", active: true },
  { label: "studio" },
  { label: "contatti" },
];

const meta: Meta<typeof Header> = {
  title: "Layout/Header",
  component: Header,
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj<typeof Header>;

export const Light: Story = {
  args: { links, tone: "light", actions: <Button size="sm">contattaci</Button> },
};

export const Primary: Story = {
  args: {
    links,
    tone: "primary",
    actions: <Button size="sm" variant="secondary">contattaci</Button>,
  },
};
