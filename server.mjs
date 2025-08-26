import React from "react";
import express from 'express'
import ReactDOMServer from 'react-dom/server';
import App from './App.server.mjs'
import {fileURLToPath} from 'url'
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
app.use('/static', express.static(__dirname))

console.log({__dirname})
app.get('/', (req, res) => {
     const serverApp = React.createElement(App);
    const appHTML = ReactDOMServer.renderToString(serverApp);
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
    <title> First SSR </title>
    </head>
    <body>
        <div id="root">
        ${appHTML}
        </div>
        <script type="module" src="/static/client.mjs"></script>
    </body>
    </html>
    `
    res.send(html)

})
app.listen(3000, () => {
    console.log("started on port: http://localhost:3000")
})
