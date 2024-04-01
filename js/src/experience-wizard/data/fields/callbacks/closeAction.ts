import { Field } from "../../pfa-fields";

export const CloseAction: Field = {
  id: "closeAction",
  label: "Trigger Callback on Close",
  description:
    "Trigger a callback function when the user closes the experience by clicking the x button in the top right corner of the experience.",
  type: "function",
  method: "code",
  required: false,
  hidden: true,
  render: "config.closeAction.callback",
};
