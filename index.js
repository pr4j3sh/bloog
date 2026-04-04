#!/usr/bin/env node

const cli = require("./src/cli");
const { greet } = require("./src/utils");

cli();

module.exports = {
  greet,
};
