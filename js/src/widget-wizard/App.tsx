import React from "react";
import { Box } from "@mui/material";
import WidgetWizard from "./components/widgetWizard";
import { createTheme, ThemeProvider, styled } from "@mui/material/styles";

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          "&:focus": {
            boxShadow: "none",
            borderColor: "none",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          width: "100%",
          "& .MuiFormHelperText-root": {
            color: "red",
            fontSize: "14px",
          },
          "& .MuiInputBase-input": {
            backgroundColor: "#FFF",
            "&:focus": {
              boxShadow: "none",
              borderColor: "none",
            },
          },
        },
      },
    },
  },
});

type CoreWidgetWizardProps = {
  accountid: string;
  accesstoken: string;
  pathforaconfig: string;
  availableaudiences: string;
  availablefields: string;
};

const CoreWidgetWizard: React.FC<CoreWidgetWizardProps> = ({
  accountid,
  accesstoken,
  pathforaconfig,
  availableaudiences,
  availablefields,
}) => {
  // url decode the pathfora config
  pathforaconfig = atob(pathforaconfig);

  return (
    <Box p={0} mb={2} bgcolor="#FFF">
      <ThemeProvider theme={theme}>
        <WidgetWizard
          accountid={accountid || ""}
          accesstoken={accesstoken || ""}
          pathforaconfig={pathforaconfig || ""}
          availableaudiences={availableaudiences || ""}
          availablefields={availablefields || ""}
        />
      </ThemeProvider>
    </Box>
  );
};

export default CoreWidgetWizard;
