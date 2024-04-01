import r2wc from "react-to-webcomponent";
import React from "react";
import * as ReactDOM from "react-dom/client";
import ExperienceWizard from "./src/experience-wizard/App";

const LyticsExperienceWizardWC = r2wc(ExperienceWizard, React, ReactDOM, {
  props: {
    accountid: "string",
    accesstoken: "string",
    pathforaconfig: "string",
  },
});

customElements.define("lytics-experiencewiz", LyticsExperienceWizardWC);
