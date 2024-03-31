import { Field } from "../../pfa-fields";

export const OnInit: Field = {
  id: "onInit",
  label: "Trigger Callback on Initialization",
  description: "Trigger a callback function when experience is initialized.",
  type: "function",
  method: "code",
  required: false,
  hidden: true,
  render: "config.onInit",
};
