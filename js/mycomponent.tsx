import r2wc from "react-to-webcomponent";
import React from "react";
import * as ReactDOM from "react-dom/client";

import App from "./App";

const HelloWC = r2wc(App, React, ReactDOM, {
  props: {
    accountid: "string",
    accesstoken: "string",
    pathforaconfig: "string",
  },
});

customElements.define("todo-item", HelloWC);

// ===============================================
// ===============================================
// import React from "react";
// import ReactDOM from "react-dom";
// import reactToWebComponent from "react-to-webcomponent";
// import PropTypes from "prop-types";

// class MyCounter extends React.Component {
//   constructor() {
//     super();
//     this.state = {
//       count: 0,
//     };
//   }

//   inc() {
//     this.setState({ count: this.state.count + 1 });
//   }

//   dec() {
//     this.setState({ count: this.state.count - 1 });
//   }

//   render() {
//     console.log("there");
//     return (
//       <div>
//         <h1>React Counter {this.props.name}</h1>
//         <button onClick={() => this.inc()}>Up</button>
//         <button onClick={() => this.dec()}>Down</button>
//         <span>{this.state.count}</span>
//       </div>
//     );
//   }
// }

// MyCounter.propTypes = {
//   name: PropTypes.string,
// };

// customElements.define(
//   "todo-item",
//   reactToWebComponent(MyCounter, React, ReactDOM)
// );
