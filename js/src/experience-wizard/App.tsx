import React from "react";
import { Box } from "@mui/material";
import ExperienceWizard from "./components/experienceWizard";

type HelloProps = {
  accountid: string;
  accesstoken: string;
  pathforaconfig: string;
};

const HelloWorld: React.FC<HelloProps> = ({
  accountid,
  accesstoken,
  pathforaconfig,
}) => {
  // url decode the pathfora config
  pathforaconfig = atob(pathforaconfig);

  return (
    <Box p={0} mb={2} bgcolor="#FFF">
      <ExperienceWizard
        accountid={accountid || ""}
        accesstoken={accesstoken || ""}
        pathforaconfig={pathforaconfig || ""}
      />
    </Box>
  );
};

export default HelloWorld;
