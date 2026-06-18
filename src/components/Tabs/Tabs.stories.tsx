import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
};
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 480 }}>
      <Tabs
        items={[
          { id: "overview", label: "panoramica", content: "Una panoramica del progetto e degli obiettivi." },
          { id: "team", label: "team", content: "Le persone che hanno lavorato al progetto." },
          { id: "results", label: "risultati", content: "I risultati raggiunti e i prossimi passi." },
        ]}
      />
    </div>
  ),
};
