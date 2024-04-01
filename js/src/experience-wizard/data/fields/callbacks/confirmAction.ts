import { Field } from "../../pfa-fields";

export const ConfirmAction: Field = {
  id: "confirmAction",
  label: "Trigger Callback on Confirm",
  description:
    "Trigger a callback function when the user converts on the experience by clicking the confirm button.",
  type: "function",
  method: "code",
  required: false,
  hidden: true,
  render: "config.confirmAction.callback",
};
