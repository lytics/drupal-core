import React from "react";
import ReactDOM from "react-dom";
import { Box } from "@mui/material";
import ExperienceWizard from "./src/experience-wizard/mainForm";
import { DrupalSettings } from "./types/drupalTypes";

// Declare Drupal and drupalSettings
declare const Drupal: any;
declare const drupalSettings: DrupalSettings;

const HelloWorld = () => {
  const accountId = drupalSettings?.lytics?.account_id;
  const accessToken = drupalSettings?.lytics?.access_token;
  const pathforaConfig = drupalSettings?.lytics?.pathfora_config;

  return (
    <Box p={0} bgcolor="#FFF">
      <ExperienceWizard
        accountid={accountId || ""}
        accesstoken={accessToken || ""}
        pathforaconfig={pathforaConfig || ""}
      />
    </Box>
  );
};

ReactDOM.render(
  <HelloWorld />,
  document.getElementById("experience-wizard-wrapper")
);
