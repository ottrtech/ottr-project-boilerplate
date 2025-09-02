import type { Meta, StoryObj } from "@storybook/nextjs";
import Button from ".";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"], // Enables automatic documentation page for this component :contentReference[oaicite:0]{index=0}
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["primary", "secondary"],
      description: "Visual style variant of the button",
    },
    onClick: { action: "clicked", description: "Click handler" },
    children: { control: "text", description: "Button content" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary Button",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary Button",
  },
};

export const Playground: Story = {
  args: {
    variant: "primary",
    children: "Playground Button",
  },
  parameters: {
    docs: {
      source: {
        // Show a custom code snippet if you prefer
        code: `<Button variant="primary">Playground Button</Button>`,
      },
    },
  },
};
