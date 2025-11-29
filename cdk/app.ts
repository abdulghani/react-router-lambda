import "source-map-support/register";
import * as cdk from "aws-cdk-lib/core";
import { KioLineLandingPageStack } from "./stack";
import dotenv from "dotenv";

function createStack() {
  dotenv.config();
  const app = new cdk.App();
  new KioLineLandingPageStack(app, "KiolineLandingPage", {});
}

createStack();
