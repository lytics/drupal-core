export class PathforaHandler {
  private client: any;

  constructor() {
    console.log("Adding Pathfora");
    this.loadPathforaLibrary("https://c.lytics.io/static/pathfora.min.js")
      .then(() => {
        this.client = (window as any).pathfora;
        console.log("Pathfora loaded successfully");
      })
      .catch((error) => {
        console.error("Error loading Pathfora script:", error);
      });
  }

  private loadPathforaLibrary(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.onload = () => resolve();
      script.onerror = () => reject(`Error loading script: ${url}`);
      document.body.appendChild(script);
    });
  }

  // serialize a javascript object into json
  // take specific care for potential callback functions
  serializeExperience(experience: any): any {
    // confirmAction.callback
    if (
      experience.config.confirmAction &&
      experience.config.confirmAction.callback
    ) {
      console.log("found callback");
      experience.config.confirmAction.callback =
        experience.config.confirmAction.callback.toString();
      console.log("cb", experience.config.confirmAction.callback);
    }

    // cancelAction.callback
    if (
      experience.config.cancelAction &&
      experience.config.cancelAction.callback
    ) {
      experience.config.cancelAction.callback =
        experience.config.cancelAction.callback.toString();
    }

    // closeAction.callback
    if (
      experience.config.closeAction &&
      experience.config.closeAction.callback
    ) {
      experience.config.closeAction.callback =
        experience.config.closeAction.callback.toString();
    }

    // onInit
    if (experience.config.onInit) {
      experience.config.onInit = experience.config.onInit.toString();
    }

    // onLoad
    if (experience.config.onLoad) {
      experience.config.onLoad = experience.config.onLoad.toString();
    }

    // onClick
    if (experience.config.onClick) {
      experience.config.onClick = experience.config.onClick.toString();
    }

    // onModalClose
    if (experience.config.onModalClose) {
      experience.config.onModalClose =
        experience.config.onModalClose.toString();
    }

    // translate object to json
    const experienceJson = JSON.stringify(experience);

    return experienceJson;
  }

  // deserialize a json object into a javascript object
  // take specific care for potential callback functions
  deserializeExperience(experienceJson: any): any {
    const experience = JSON.parse(experienceJson);

    // Helper function to safely create function from string
    const createFunction = (str: string) => {
      try {
        return new Function(`return ${str}`)();
      } catch (error) {
        console.error("Error creating function:", error);
        return null; // Return null if function creation fails
      }
    };

    // confirmAction.callback
    if (
      experience.config.confirmAction &&
      experience.config.confirmAction.callback
    ) {
      experience.config.confirmAction.callback = createFunction(
        experience.config.confirmAction.callback
      );
    }

    // cancelAction.callback
    if (
      experience.config.cancelAction &&
      experience.config.cancelAction.callback
    ) {
      experience.config.cancelAction.callback = createFunction(
        experience.config.cancelAction.callback
      );
    }

    // closeAction.callback
    if (
      experience.config.closeAction &&
      experience.config.closeAction.callback
    ) {
      experience.config.closeAction.callback = createFunction(
        experience.config.closeAction.callback
      );
    }

    // onInit
    if (experience.config.onInit) {
      experience.config.onInit = createFunction(experience.config.onInit);
    }

    // onLoad
    if (experience.config.onLoad) {
      experience.config.onLoad = createFunction(experience.config.onLoad);
    }

    // onClick
    if (experience.config.onClick) {
      experience.config.onClick = createFunction(experience.config.onClick);
    }

    // onModalClose
    if (experience.config.onModalClose) {
      experience.config.onModalClose = createFunction(
        experience.config.onModalClose
      );
    }

    return experience;
  }

  testExperience(experience): void {
    let config = experience.config;
    config.id = "test-experience";

    console.log("config", config);
    let module;
    switch (experience.details.type) {
      case "message":
        module = new this.client.Message(config);
        break;
      case "form":
        module = new this.client.Form(config);
        break;
      default:
        console.error("Unsupported experience type:", experience.details.type);
    }

    this.client.initializeWidgets([module]);
  }
}
