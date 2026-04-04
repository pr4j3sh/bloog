const { argv } = require("node:process");
const Bloog = require("./core");

async function cli() {
  args = argv.slice(2);
  if (args.length > 2) {
    throw Error("invalid arguments");
  }

  flag = args[0];
  input = args[1];

  if (flag == "-t") {
    // parse text
    const payload = {
      topic: input,
    };
    const bloog = new Bloog(payload);
    await bloog.generate();
    await bloog.write();
  } else if (flag == "-f") {
    // parse file
  } else {
    throw Error("invalid flag");
  }
}

module.exports = cli;
