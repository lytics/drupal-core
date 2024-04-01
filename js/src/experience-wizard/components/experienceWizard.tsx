import React, { useEffect, useState } from "react";
import { Box, Button, Stack, Tab, Tabs, Typography } from "@mui/material";

import {
  Field,
  type,
  headline,
  layout,
  variant,
  theme,
  backgroundColor,
  textColor,
  headlineColor,
  closeColor,
  actionBackgroundColor,
  actionTextColor,
  cancelBackgroundColor,
  cancelTextColor,
  fieldBackgroundColor,
  message,
  okShow,
  okMessage,
  cancelShow,
  cancelMessage,
  image,
  positionSelector,
  position,
  origin,
  pushDown,
  experienceTitle,
  experienceDescription,
  experienceSlug,
  experienceStatus,
  displayConditions,
  hideAfter,
  pageVisits,
  scrollPercentageToDisplay,
  showDelay,
  showOnExitIntent,
  impressionsGlobalDuration,
  impressionsGlobalSession,
  impressionsGlobalTotal,
  impressionsWidgetDuration,
  impressionsWidgetSession,
  impressionsWidgetTotal,
  hideAfterActionClosedHideCount,
  hideAfterActionClosedHideDuration,
  hideAfterActionConfirmHideCount,
  hideAfterActionConfirmHideDuration,
  hideAfterActionCancelHideCount,
  hideAfterActionCancelHideDuration,
  urlContains,
  confirmAction,
  cancelAction,
  closeAction,
  onInit,
  onLoad,
  audience,
  audienceWithOptions,
} from "../data/pfa-fields";

import { TextAreaInput } from "./form/textarea";
import { TextInput } from "./form/input";
import { SelectInput } from "./form/select";
import { SectionHeader } from "./form/sectionHeader";
import { CodeEditor } from "./form/codeEditor";
import { MessagingSection } from "./messaging";
import { TargetingSection } from "./targeting";
import { PositionSection } from "./position";
import { BrandingSection } from "./branding";
import { DisplayRulesSection } from "./displayRules";
import { PathforaHandler } from "../utility/pathforaInterface";
import { CallbackFnEditor } from "./form/callbackFn";

import { removeEmptyObjects, getValueByDotNotation } from "../utility/objects";

interface ExperienceWizardProps {
  accountid: string;
  accesstoken: string;
  pathforaconfig: string;
}

const inputSpaceVert = 4;

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      flex={1}
      id={`configuration-panel-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </Box>
  );
}

const ExperienceWizard: React.FC<ExperienceWizardProps> = ({
  accountid,
  accesstoken,
  pathforaconfig,
}) => {
  const [formValues, setFormValues] = useState<{
    [key: string]: any;
  }>({});
  const [formFieldVisibility, setFormFieldVisibility] = useState<{
    [key: string]: boolean;
  }>({});
  const [editorTypeTabValue, setEditorTypeTabValue] = useState(0);
  const [basicEditorTabValue, setBasicEditorTabValue] = useState(0);
  const [advancedEditorTabValue, setAdvancedEditorTabValue] = useState(0);
  const [renderedConfig, setRenderedConfig] = useState(pathforaconfig);
  const [pathfora, setPathfora] = useState<any>();

  const fields: Field[] = [
    type,
    headline,
    layout,
    variant,
    theme,
    backgroundColor,
    textColor,
    headlineColor,
    closeColor,
    actionBackgroundColor,
    actionTextColor,
    cancelBackgroundColor,
    cancelTextColor,
    fieldBackgroundColor,
    message,
    okShow,
    okMessage,
    cancelShow,
    cancelMessage,
    image,
    positionSelector,
    position,
    origin,
    pushDown,
    experienceTitle,
    experienceDescription,
    experienceSlug,
    experienceStatus,
    displayConditions,
    hideAfter,
    pageVisits,
    scrollPercentageToDisplay,
    showDelay,
    showOnExitIntent,
    impressionsGlobalDuration,
    impressionsGlobalSession,
    impressionsGlobalTotal,
    impressionsWidgetDuration,
    impressionsWidgetSession,
    impressionsWidgetTotal,
    hideAfterActionCancelHideCount,
    hideAfterActionClosedHideDuration,
    hideAfterActionClosedHideCount,
    hideAfterActionConfirmHideCount,
    hideAfterActionConfirmHideDuration,
    hideAfterActionCancelHideCount,
    hideAfterActionCancelHideDuration,
    urlContains,
    confirmAction,
    cancelAction,
    closeAction,
    onInit,
    onLoad,
    audience,
  ];

  useEffect(() => {
    // console.log("accountid", accountid);
    // console.log("accesstoken", accesstoken);
    // console.log("pathforaconfig", pathforaconfig);
  }, []);

  // initalize the pathfora handler
  useEffect(() => {
    const pathforaHandler = async () => {
      try {
        const handler = new PathforaHandler();
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Adjust the delay as needed
        setPathfora(handler);
      } catch (error) {
        console.error("Error creating PathforaHandler:", error);
      }
    };

    pathforaHandler();
  }, []);

  useEffect(() => {
    updateValuesFromConfig(pathforaconfig);
  }, []);

  useEffect(() => {
    checkSourceLink();
  }),
    [formValues];

  useEffect(() => {
    const editConfig = document.getElementById(
      "edit-configuration"
    ) as HTMLInputElement;
    if (editConfig) {
      editConfig.value = renderConfiguration();
    }
  }, [formValues]);

  const handlePathforaPreview = () => {
    let config = JSON.parse(renderedConfig);
    const experience = pathfora?.deserializeExperience(config);
    experience;
    pathfora?.testExperience(experience);
  };

  const updateValuesFromConfig = (config: string) => {
    if (!config) {
      return;
    }
    const inboundPathforaConfig = JSON.parse(config);

    // handle basic fields
    fields.forEach((field) => {
      const { id, render } = field;
      const value = getValueByDotNotation(inboundPathforaConfig, render);
      setFormValues((prevState) => ({
        ...prevState,
        [id]: value,
      }));
      checkDependency(field.id, value);
    });
  };

  const handleEditorTypeTabChange = (event, newValue) => {
    setEditorTypeTabValue(newValue);
  };

  const handleBasicEditorTabChange = (event, newValue) => {
    setBasicEditorTabValue(newValue);
  };

  const handleAdvancedEditorTabChange = (event, newValue) => {
    setAdvancedEditorTabValue(newValue);
  };

  const handleChange = (fieldId: string, value: any) => {
    setFormValues((prevFormValues) => ({
      ...prevFormValues,
      [fieldId]: value,
    }));

    checkDependency(fieldId, value);
  };

  const renderConfiguration = () => {
    let config = {};

    fields.forEach((field) => {
      // check if we have a valid value set
      const hasValue = formValues[field.id] !== undefined;

      // if we have a value render its position in the config object
      const pathArray = field.render.split(".");
      const pathsToVerify = pathArray.slice(0, pathArray.length - 1);

      // loop each of the paths to verify and ensure there is a value set, we can assume these will all be objects
      let currentObject = config;
      pathsToVerify.forEach((path) => {
        if (!currentObject[path]) {
          currentObject[path] = {};
        }
        currentObject = currentObject[path];
      });

      // if we have a value set, add it to the config object
      if (hasValue) {
        currentObject[pathArray[pathArray.length - 1]] = formValues[field.id];
      }
    });

    config = removeEmptyObjects(config);

    const output = JSON.stringify(config, null, 2);
    setRenderedConfig(output);

    return output;
  };

  const checkSourceLink = () => {
    const titleElement = document.getElementById(
      "edit-title"
    ) as HTMLInputElement;
    titleElement.value = formValues[experienceTitle.id] as string;

    const descriptionElement = document.getElementById(
      "edit-description"
    ) as HTMLInputElement;
    descriptionElement.value = formValues[experienceDescription.id] as string;

    const statusElement = document.getElementById(
      "edit-status"
    ) as HTMLInputElement;
    statusElement.value = formValues[experienceStatus.id] as string;

    const configElement = document.getElementById(
      "edit-configuration"
    ) as HTMLInputElement;
    configElement.value = renderConfiguration();
  };

  const checkDependency = (fieldID: string, value: string) => {
    const field = fields.find((field) => field.id === fieldID);

    if (!field?.dependencies) {
      return;
    }

    // get all fields to show and hide them initially
    const uniqueFieldsToShow = new Set<string>();
    field.dependencies?.forEach((dependency) => {
      dependency.fieldsToShow.forEach((fieldId: string) => {
        uniqueFieldsToShow.add(fieldId);
      });
    });
    const allFieldsToShow = Array.from(uniqueFieldsToShow);

    // set visibility to false for all fields to show
    allFieldsToShow.forEach((id) => {
      setFormFieldVisibility((prevVisibility) => ({
        ...prevVisibility,
        [id]: false,
      }));
    });

    let valuesToCheck: string[] = [];
    if (field.type === "array" && value) {
      valuesToCheck = value.split(",");
    } else {
      valuesToCheck = [value];
    }

    valuesToCheck.forEach((v) => {
      // see if there is a dependency where the value matches the value set for the field
      const dependencyMatch = field.dependencies?.find(
        (dependency) => dependency.value === v
      );

      // if there is a match, show the fields
      if (dependencyMatch) {
        dependencyMatch.fieldsToShow.forEach((id) => {
          setFormFieldVisibility((prevVisibility) => ({
            ...prevVisibility,
            [id]: true,
          }));
        });
      }
    });
  };

  const isFieldSet = (field: string): boolean => {
    return (
      formValues[field] !== undefined &&
      formValues[field] !== "" &&
      formValues[field] !== "false"
    );
  };

  const handleConfigChange = (value: string) => {
    updateValuesFromConfig(value);
  };

  const renderCallbackFunction = (value: string) => {
    if (!value) {
      return false;
    }
    let callback;
    try {
      callback = Function('"use strict";return (' + value + ")")();
    } catch (error) {
      console.warn("Invalid function:", error);
      return;
    }
    if (typeof callback !== "function") {
      console.warn("Invalid function:", callback, "is not a function");
      return;
    }
    return callback;
  };

  const handleCallbackChange = (field: Field, value: string) => {
    if (!value) {
      return;
    }
    const callbackFn = renderCallbackFunction(value);
    if (!callbackFn) {
      throw new Error("Callback function is not defined.");
      return;
    }

    const callbackFnString = callbackFn.toString();
    setFormValues((prevFormValues) => ({
      ...prevFormValues,
      [field.id]: callbackFnString,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    // event.preventDefault();
    // const formData: { [key: string]: string } = {};
    // PFAFields.forEach((field) => {
    //   const inputElement = document.getElementById(
    //     field.id
    //   ) as HTMLInputElement;
    //   formData[field.id] = inputElement.value;
    // });
    // console.log(JSON.stringify(formData, null, 2));
  };

  return (
    <form onSubmit={handleSubmit}>
      <Button
        variant="contained"
        color="primary"
        onClick={handlePathforaPreview}
        style={{
          position: "fixed",
          right: 20,
          bottom: 5,
          transform: "translateY(-50%)",
          zIndex: 1200,
        }}
      >
        Preview Experience
      </Button>

      <Stack spacing={3}>
        {/* top level experience details */}
        <Stack spacing={2}>
          <SectionHeader
            headline={"Details"}
            description={
              "Manage the top level details for your experience is displayed and accessed by site admins."
            }
          />
          <Stack direction={"row"} spacing={10}>
            <Stack direction="column" spacing={inputSpaceVert} flex={1}>
              <Stack direction="row" spacing={inputSpaceVert} flex={1}>
                <Box flex={1}>
                  <TextInput
                    field={experienceTitle}
                    visible={
                      formFieldVisibility[experienceTitle.id] ||
                      !experienceTitle.hidden
                    }
                    formValues={formValues}
                    handleChange={handleChange}
                  />
                </Box>
                <Box maxWidth={450}>
                  <TextInput
                    field={experienceSlug}
                    visible={
                      formFieldVisibility[experienceSlug.id] ||
                      !experienceSlug.hidden
                    }
                    formValues={formValues}
                    inputProps={{
                      pattern: "[a-z0-9_\\-]*",
                      title:
                        "Please enter a valid slug (letters, numbers, underscore, and hyphen)",
                    }}
                    handleChange={handleChange}
                  />
                </Box>
              </Stack>
              <TextAreaInput
                field={experienceDescription}
                visible={
                  formFieldVisibility[experienceDescription.id] ||
                  !experienceDescription.hidden
                }
                rows={2}
                formValues={formValues}
                handleChange={handleChange}
              />
            </Stack>
            <Stack direction="column" spacing={2}>
              <Box
                p={5}
                sx={{
                  minWidth: "200px",
                  background:
                    "linear-gradient(87.28deg, rgba(209, 199, 245, 0.4) -4.23%, rgba(185, 237, 252, 0.4) 127.49%)",
                  borderRadius: "5px",
                }}
              >
                <SelectInput
                  field={experienceStatus}
                  position={"default"}
                  visible={
                    formFieldVisibility[experienceStatus.id] ||
                    !experienceStatus.hidden
                  }
                  formValues={formValues}
                  handleChange={handleChange}
                />
              </Box>
            </Stack>
          </Stack>
        </Stack>

        {/* configure experience details */}
        <Stack pt={3} spacing={inputSpaceVert}>
          <SectionHeader
            headline={"Configuration"}
            description={
              "Manage the details of your campaign such as top-level type, design and display conditions."
            }
          />
          <SelectInput
            field={type}
            position={"default"}
            visible={formFieldVisibility[type.id] || !type.hidden}
            formValues={formValues}
            handleChange={handleChange}
          />

          {isFieldSet(type.id) && (
            <Stack flex={1} spacing={0}>
              <Tabs
                value={editorTypeTabValue}
                onChange={handleEditorTypeTabChange}
                style={{ marginLeft: "auto" }}
                sx={{
                  "& .MuiButtonBase-root": {
                    "&:focus": {
                      boxShadow: "none",
                      borderColor: "none",
                    },
                  },
                  background: "#ECECEC",
                }}
              >
                <Tab label="Basic Editor" />
                <Tab label="Advanced Editor" />
              </Tabs>

              {editorTypeTabValue === 1 && (
                <Box
                  sx={{
                    flexGrow: 1,
                    bgcolor: "background.paper",
                    display: "flex",
                  }}
                >
                  <Tabs
                    orientation="vertical"
                    variant="scrollable"
                    value={advancedEditorTabValue}
                    onChange={handleAdvancedEditorTabChange}
                    sx={{
                      borderRight: 1,
                      borderColor: "divider",
                      "& .MuiButtonBase-root": {
                        "&:focus": {
                          boxShadow: "none",
                          borderColor: "none",
                        },
                      },
                    }}
                  >
                    <Tab label="Pathfora" id={"advanced-tab-0"} />
                    <Tab label="Callbacks" id={"advanced-tab-2"} />
                    {/* <Tab label="CSS" id={"advanced-tab-1"} /> */}
                  </Tabs>

                  {/* Pathfora Editor Tab */}
                  <TabPanel value={advancedEditorTabValue} index={0}>
                    <Box pl={1}>
                      <CodeEditor
                        value={renderedConfig}
                        onChange={handleConfigChange}
                      />
                    </Box>
                  </TabPanel>

                  {/* Callback Function Editor Tab */}
                  <TabPanel value={advancedEditorTabValue} index={1}>
                    <Stack spacing={3} pl={1}>
                      <Stack direction={"row"} spacing={3}>
                        <CallbackFnEditor
                          field={confirmAction}
                          formValues={formValues}
                          handleChange={handleCallbackChange}
                        />
                        <CallbackFnEditor
                          field={cancelAction}
                          formValues={formValues}
                          handleChange={handleCallbackChange}
                        />
                      </Stack>
                      <Stack
                        direction={"row"}
                        spacing={3}
                        flex={1}
                        alignItems={"stretch"}
                      >
                        <CallbackFnEditor
                          field={closeAction}
                          formValues={formValues}
                          handleChange={handleCallbackChange}
                        />
                        <CallbackFnEditor
                          field={onInit}
                          formValues={formValues}
                          handleChange={handleCallbackChange}
                        />
                      </Stack>
                      <CallbackFnEditor
                        field={onLoad}
                        formValues={formValues}
                        handleChange={handleCallbackChange}
                      />
                    </Stack>
                  </TabPanel>

                  {/* CSS Editor Tab */}
                  {/* <TabPanel value={advancedEditorTabValue} index={2}>
                    <Box>
                      <CodeEditor value={""} onChange={handleConfigChange} />
                    </Box>
                  </TabPanel> */}
                </Box>
              )}
              {editorTypeTabValue === 0 && (
                <Box
                  sx={{
                    flexGrow: 1,
                    bgcolor: "background.paper",
                    display: "flex",
                  }}
                >
                  <Tabs
                    orientation="vertical"
                    variant="scrollable"
                    value={basicEditorTabValue}
                    onChange={handleBasicEditorTabChange}
                    sx={{
                      borderRight: 1,
                      borderColor: "divider",
                      "& .MuiButtonBase-root": {
                        "&:focus": {
                          boxShadow: "none",
                          borderColor: "none",
                        },
                      },
                    }}
                  >
                    <Tab label="Messaging" id={"basic-tab-0"} />
                    <Tab label="Targeting" id={"basic-tab-1"} />
                    <Tab label="Layout" id={"basic-tab-2"} />
                    <Tab label="Branding" id={"basic-tab-3"} />
                    <Tab label="Display Rules" id={"basic-tab-4"} />
                  </Tabs>

                  {/* Messaging Tab */}
                  <TabPanel value={basicEditorTabValue} index={0}>
                    <MessagingSection
                      formValues={formValues}
                      isFieldSet={isFieldSet}
                      handleChange={handleChange}
                      formFieldVisibility={formFieldVisibility}
                      spacing={inputSpaceVert}
                    />
                  </TabPanel>

                  {/* Taregeting Tab */}
                  <TabPanel value={basicEditorTabValue} index={1}>
                    <TargetingSection
                      formValues={formValues}
                      isFieldSet={isFieldSet}
                      handleChange={handleChange}
                      apitoken={accesstoken}
                    />
                  </TabPanel>

                  {/* Position Tab */}
                  <TabPanel value={basicEditorTabValue} index={2}>
                    <PositionSection
                      formValues={formValues}
                      isFieldSet={isFieldSet}
                      handleChange={handleChange}
                      formFieldVisibility={formFieldVisibility}
                      spacing={inputSpaceVert}
                    />
                  </TabPanel>

                  {/* Branding Tab */}
                  <TabPanel value={basicEditorTabValue} index={3}>
                    <BrandingSection
                      formValues={formValues}
                      handleChange={handleChange}
                      formFieldVisibility={formFieldVisibility}
                    />
                  </TabPanel>

                  {/* Display Rules Tab */}
                  <TabPanel value={basicEditorTabValue} index={4}>
                    <DisplayRulesSection
                      formValues={formValues}
                      isFieldSet={isFieldSet}
                      handleChange={handleChange}
                      formFieldVisibility={formFieldVisibility}
                      spacing={inputSpaceVert}
                    />
                  </TabPanel>
                </Box>
              )}
            </Stack>
          )}
        </Stack>
      </Stack>
    </form>
  );
};

export default ExperienceWizard;
