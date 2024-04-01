import { Field } from "../../pfa-fields";

export const OnLoad: Field = {
  id: "onLoad",
  label: "Trigger Callback on Load",
  description: "Trigger a callback function when experience is first loaded.",
  type: "function",
  method: "code",
  required: false,
  hidden: true,
  render: "config.onLoad",
};
