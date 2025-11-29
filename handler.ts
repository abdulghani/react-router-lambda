// import { initializeLocale } from "./@/lib/date.js";
// import { initializeVapid } from "./@/lib/initialize-vapid.js";

// initializeLocale();
// initializeVapid();

import * as build from "build/server/index.js";
import { createAPIGatewayV2RequestHandler } from "@geostrategists/react-router-aws";

export const handler = createAPIGatewayV2RequestHandler({
  build,
  mode: process.env.NODE_ENV,
});
