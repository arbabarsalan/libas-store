// Netlify Functions wrapper: the platform drives each request, so the
// existing Express app is wrapped with serverless-http instead of listening.
const serverless = require("serverless-http");
const app = require("../../server/src/server.js");

exports.handler = serverless(app);
