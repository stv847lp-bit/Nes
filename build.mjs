// Wraps src/app.html in a full document with iPad home-screen (PWA) tags → index.html
import { readFileSync, writeFileSync } from "node:fs";
const app = readFileSync(new URL("./src/app.html", import.meta.url), "utf8");
const head = `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Nes Calc">
<meta name="theme-color" content="#0d121a">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" href="icon-512.png">
<link rel="manifest" href="manifest.json">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style>
</head>
<body>
`;
writeFileSync(new URL("./index.html", import.meta.url), head + app + "\n</body>\n</html>\n");
console.log("built index.html");
