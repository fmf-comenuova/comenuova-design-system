import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardBody, CardFooter } from "./Card";
import { Button } from "../Button/Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  argTypes: {
    variant: { control: "inline-radio", options: ["elevated", "outlined", "filled"] },
    padding: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: 360 }}>
      <CardHeader>il progetto</CardHeader>
      <CardBody>
        Una panoramica del lavoro svolto, raccontata con chiarezza e nel tono
        del brand. Light weight body copy on a clean surface.
      </CardBody>
      <CardFooter>
        <Button size="sm">apri</Button>
        <Button size="sm" variant="ghost">dettagli</Button>
      </CardFooter>
    </Card>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {(["elevated", "outlined", "filled"] as const).map((v) => (
        <Card key={v} variant={v} style={{ width: 220 }}>
          <CardHeader>{v}</CardHeader>
          <CardBody>Surface variant example.</CardBody>
        </Card>
      ))}
    </div>
  ),
};
