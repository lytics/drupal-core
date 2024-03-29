// import { FC } from "react";

// type HelloProps = {
//   name: string;
// };

// const HelloApp: FC<HelloProps> = ({ name }) => {
//   return <h1>Hello, {name}!</h1>;
// };

// export default HelloApp;

import React from "react";
import { Box } from "@mui/material";
import ExperienceWizard from "./src/experience-wizard/mainForm";
import { DrupalSettings } from "./types/drupalTypes";

// Declare Drupal and drupalSettings
declare const Drupal: any;
declare const drupalSettings: DrupalSettings;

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

  console.log("accountid: ", accountid);
  console.log("accesstoken: ", accesstoken);
  console.log("pathforaconfig: ", pathforaconfig);

  return (
    <Box p={0} bgcolor="#FFF">
      <ExperienceWizard
        accountid={accountid || ""}
        accesstoken={accesstoken || ""}
        pathforaconfig={pathforaconfig || ""}
      />
    </Box>
  );
};

export default HelloWorld;

// ReactDOM.render(
//   <HelloWorld />,
//   document.getElementById("experience-wizard-wrapper")
// );
