// Online version. Set the environment variable API_KEY on your host.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || "change-me";
let latest = {};

http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/data") {
    if (req.headers["x-api-key"] !== API_KEY) {
      res.writeHead(401).end("unauthorized");
      return;
    }
    let body = "";
    req.on("data", c => (body += c));
    req.on("end", () => {
      try {
        const { r, g, b } = JSON.parse(body);
        latest = { r, g, b, time: Date.now() };
        res.writeHead(200).end("ok");
      } catch {
        res.writeHead(400).end("bad json");
      }
    });
  } else if (req.url === "/latest") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(latest));
  } else {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(fs.readFileSync(path.join(__dirname, "index.html")));
  }
}).listen(PORT, () => console.log("Listening on " + PORT));
