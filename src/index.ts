import { createServer } from "http";
import os from "os";

const systemOsHostName = os.hostname();
const systemOsHostPlatForm = os.platform();
console.log("systemOsHostName ===>", systemOsHostName);
console.log("systemOsHostPlatForm", systemOsHostPlatForm);

const server = createServer((req, res) => {
    console.log("req.", req.url);
    console.log("req.", req.method);
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("Hello World");
    } else if (req.url === "/code" && req.method === "GET") {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("code hello");
    } else if (req.url === "/redirect" && req.method === "GET") {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("Your Redirected to this route because of you enter in non route");
    } else {
        res.writeHead(302, { location: "/redirect" });
        return res.end();
    }
});

server.listen(3000, () => {
    console.log("server is running in port 3000");
});
