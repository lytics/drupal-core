import React from "react";
import { Box } from "@mui/material";
import WidgetWizard from "./components/widgetWizard";

type CoreWidgetWizardProps = {
  accountid: string;
  accesstoken: string;
  pathforaconfig: string;
};

const CoreWidgetWizard: React.FC<CoreWidgetWizardProps> = ({
  accountid,
  accesstoken,
  pathforaconfig,
}) => {
  // url decode the pathfora config
  pathforaconfig = atob(pathforaconfig);

  return (
    <Box p={0} mb={2} bgcolor="#FFF">
      <WidgetWizard
        accountid={accountid || ""}
        accesstoken={accesstoken || ""}
        pathforaconfig={pathforaconfig || ""}
      />
    </Box>
  );
};

export default CoreWidgetWizard;
