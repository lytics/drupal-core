import React from "react";
import { Stack, Typography } from "@mui/material";
import { Field } from "../../data/pfa-fields";
import { CodeEditor } from "./codeEditor";

export interface CallbackFnEditorProps {
  field: Field;
  formValues: { [key: string]: string };
  handleChange: (field: Field, value: string) => void;
}

export const CallbackFnEditor: React.FC<CallbackFnEditorProps> = ({
  field,
  formValues,
  handleChange,
}) => {
  return (
    <Stack>
      <Typography variant="h6">{field.label}</Typography>
      <Typography variant="body2">{field.description}</Typography>
      <CodeEditor
        value={formValues[field.id]}
        onChange={(value) => handleChange(field, value)}
        height={200}
      />
    </Stack>
  );
};
