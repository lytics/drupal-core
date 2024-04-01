import React from "react";
import { Avatar, Stack, Typography } from "@mui/material";

export interface NumberedSectionProps {
  number: number;
  inputSpaceVertical?: number;
  headline: string;
  description?: string;
  children: React.ReactNode;
  sx?: any;
}

export const StepHeader = ({ number, label, description = "" }) => {
  return (
    <Stack direction="row" spacing={2} alignItems="center" pb={2}>
      <Avatar
        sx={{
          background:
            "linear-gradient(114.71deg, #8610D3 35.06%, #BE32D5 88.83%)",
          color: "#FFF",
        }}
      >
        {number}
      </Avatar>
      <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
        {label}
      </Typography>
      {description && (
        <Typography sx={{ fontSize: "14px", color: "#666" }}>
          {description}
        </Typography>
      )}
    </Stack>
  );
};

export const NumberedSection: React.FC<NumberedSectionProps> = ({
  children,
  description,
  inputSpaceVertical,
  headline,
  number,
  sx,
}) => {
  return (
    <Stack
      direction="column"
      spacing={inputSpaceVertical || 3}
      flex={1}
      bgcolor={"#F7F7F7"}
      p={5}
      ml={1}
      sx={sx}
    >
      <StepHeader number={number} label={headline} description={description} />
      {children}
    </Stack>
  );
};
