#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { LambdaGatewayStack } from "../lib/lambda-gateway-stack";

const app = new cdk.App();

const lambdaStack = new LambdaGatewayStack(app, "LambdaGatewayStack", {});
