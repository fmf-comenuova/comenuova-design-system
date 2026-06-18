import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  args: { label: "email", placeholder: "namelastname@comenuova.com" },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { render: (a) => <div style={{ width: 320 }}><Input {...a} /></div> };

export const WithHint: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Input label="nome" hint="Usa l'iniziale minuscola, come nel logo." placeholder="mario rossi" />
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Input label="email" defaultValue="not-an-email" error="Inserisci un indirizzo valido." />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Input label="codice" value="CN-0001" disabled />
    </div>
  ),
};
