export class PathforaHandler {
  private client: any;

  constructor(loadPathforaLibrary = false) {
    if (loadPathforaLibrary) {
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
  }

  loadPathforaLibrary(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.onload = () => resolve();
      script.onerror = () => reject(`Error loading script: ${url}`);
      document.body.appendChild(script);
    });
  }

  serializeWidget(widget: any): any {
    // confirmAction.callback
    if (widget.config.confirmAction && widget.config.confirmAction.callback) {
      widget.config.confirmAction.callback =
        widget.config.confirmAction.callback.toString();
    }

    // cancelAction.callback
    if (widget.config.cancelAction && widget.config.cancelAction.callback) {
      widget.config.cancelAction.callback =
        widget.config.cancelAction.callback.toString();
    }

    // closeAction.callback
    if (widget.config.closeAction && widget.config.closeAction.callback) {
      widget.config.closeAction.callback =
        widget.config.closeAction.callback.toString();
    }

    // onInit
    if (widget.config.onInit) {
      widget.config.onInit = widget.config.onInit.toString();
    }

    // onLoad
    if (widget.config.onLoad) {
      widget.config.onLoad = widget.config.onLoad.toString();
    }

    // onClick
    if (widget.config.onClick) {
      widget.config.onClick = widget.config.onClick.toString();
    }

    // onModalClose
    if (widget.config.onModalClose) {
      widget.config.onModalClose = widget.config.onModalClose.toString();
    }

    // translate object to json
    const widgetJSON = JSON.stringify(widget);

    return widgetJSON;
  }

  deserializeWidget(widget: any): any {
    // if the widget is a string (json), parse it
    if (typeof widget === "string") {
      widget = JSON.parse(widget);
    }

    const createFunction = (str: string) => {
      try {
        return new Function(`return ${str}`)();
      } catch (error) {
        console.error("Error creating function:", error);
        return null;
      }
    };

    // confirmAction.callback
    if (widget?.config?.confirmAction?.callback) {
      widget.config.confirmAction.callback = createFunction(
        widget.config.confirmAction.callback
      );
    }

    // cancelAction.callback
    if (widget?.config?.cancelAction?.callback) {
      widget.config.cancelAction.callback = createFunction(
        widget.config.cancelAction.callback
      );
    }

    // closeAction.callback
    if (widget?.config?.closeAction?.callback) {
      widget.config.closeAction.callback = createFunction(
        widget.config.closeAction.callback
      );
    }

    // onInit
    if (widget?.config?.onInit) {
      widget.config.onInit = createFunction(widget.config.onInit);
    }

    // onLoad
    if (widget?.config?.onLoad) {
      widget.config.onLoad = createFunction(widget.config.onLoad);
    }

    // onClick
    if (widget?.config?.onClick) {
      widget.config.onClick = createFunction(widget.config.onClick);
    }

    // onModalClose
    if (widget?.config?.onModalClose) {
      widget.config.onModalClose = createFunction(widget.config.onModalClose);
    }

    return widget;
  }

  testWidget(widget): void {
    let config = widget.config;

    config.id = "test-widget";

    if (config?.displayConditions?.urlContains) {
      config.displayConditions.urlContains = [];
    }

    let module;

    switch (widget.details.type) {
      case "message":
        module = new this.client.Message(config);
        break;
      case "recommendation":
        module = new this.client.Message(config);
        break;
      case "form":
        module = new this.client.Form(config);
        break;
      default:
        console.error("Unsupported widget type:", widget.details.type);
    }

    this.client.initializeWidgets([module]);
  }
}
