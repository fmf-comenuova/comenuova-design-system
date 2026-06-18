import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  args: { tone: "info", title: "nota", children: "Un messaggio informativo nel tono del brand." },
  argTypes: { tone: { control: "inline-radio", options: ["info", "success", "warning", "danger"] } },
};
export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {};

export const AllTones: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 480 }}>
      <Alert tone="info" title="informazione">Aggiornamento disponibile.</Alert>
      <Alert tone="success" title="completato">Il progetto è stato salvato.</Alert>
      <Alert tone="warning" title="attenzione">Controlla i dati inseriti.</Alert>
      <Alert tone="danger" title="errore" onDismiss={() => {}}>Qualcosa è andato storto.</Alert>
    </div>
  ),
};
