import React from "https://esm.sh/react";
import ReactDOM from "https://esm.sh/react-dom/client";
import App from './App.client.mjs'

const container = document.getElementById("root");

ReactDOM.hydrateRoot(container, React.createElement(App))