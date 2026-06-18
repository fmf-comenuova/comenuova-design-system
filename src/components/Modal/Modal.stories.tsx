import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Modal } from "./Modal";
import { Button } from "../Button/Button";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
};
export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>apri dialog</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="conferma"
          footer={
            <>
              <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>annulla</Button>
              <Button size="sm" onClick={() => setOpen(false)}>conferma</Button>
            </>
          }
        >
          Vuoi procedere con il salvataggio del progetto? Questa azione può
          essere annullata in seguito.
        </Modal>
      </>
    );
  },
};
