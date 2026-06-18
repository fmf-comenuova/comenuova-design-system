import type { Meta, StoryObj } from "@storybook/react";
import { Table } from "./Table";
import { Badge } from "../Badge/Badge";

const meta: Meta = { title: "Components/Table" };
export default meta;
type Story = StoryObj;

type Row = { progetto: string; cliente: string; stato: string };

export const Default: Story = {
  render: () => (
    <div style={{ width: 560 }}>
      <Table<Row>
        caption="Progetti recenti"
        columns={[
          { key: "progetto", header: "progetto" },
          { key: "cliente", header: "cliente" },
          {
            key: "stato",
            header: "stato",
            align: "right",
            render: (r) => (
              <Badge tone={r.stato === "attivo" ? "success" : "neutral"} variant="soft">
                {r.stato}
              </Badge>
            ),
          },
        ]}
        rows={[
          { progetto: "rebrand", cliente: "Houston", stato: "attivo" },
          { progetto: "sito web", cliente: "ACME", stato: "concluso" },
          { progetto: "packaging", cliente: "Verdi", stato: "attivo" },
        ]}
      />
    </div>
  ),
};
