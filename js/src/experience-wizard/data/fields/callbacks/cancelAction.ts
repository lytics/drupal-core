import { Field } from "../../pfa-fields";

export const CancelAction: Field = {
  id: "cancelAction",
  label: "Trigger Callback on Cancel",
  description:
    "Trigger a callback function when the user clicks the cancel button if applicable.",
  type: "function",
  method: "code",
  required: false,
  hidden: true,
  render: "config.cancelAction.callback",
};
