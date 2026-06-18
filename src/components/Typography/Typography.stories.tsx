import type { Meta, StoryObj } from "@storybook/react";
import { Heading, Text } from "./Typography";

const meta: Meta = {
  title: "Foundations/Typography",
};
export default meta;
type Story = StoryObj;

export const Headings: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <Heading level={1}>come nuova</Heading>
      <Heading level={2}>section title</Heading>
      <Heading level={3}>subsection title</Heading>
      <Heading level={4}>small heading</Heading>
    </div>
  ),
};

export const BodyText: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 560 }}>
      <Text size="lg" weight="regular">
        Lead paragraph in Regular weight, used for subtitles and intros.
      </Text>
      <Text>
        Body copy in Light weight, as specified by the brand guidelines. Sed ut
        perspiciatis unde omnis iste natus error sit voluptatem accusantium
        doloremque laudantium, totam rem aperiam.
      </Text>
      <Text muted size="sm">
        Muted small text for captions and secondary information.
      </Text>
    </div>
  ),
};
