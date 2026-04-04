const { argv } = require("node:process");
const Bloog = require("./core");
const { read, help } = require("./utils");
const path = require("node:path");

async function cli() {
  try {
    args = argv.slice(2);
    if (args.length > 2) {
      throw Error("invalid arguments");
    }

    flag = args[0];
    input = args[1];

    if (flag == "-t") {
      const payload = {
        topic: input,
      };
      const bloog = new Bloog(payload);
      await bloog.generate();
      await bloog.write();
    } else if (flag == "-f") {
      const filePath = path.resolve(input);
      const saveFile = input.split("/").slice(-1)[0];

      const content = await read(filePath);

      const payload = {
        content: content,
      };

      const bloog = new Bloog(payload);
      await bloog.generate();
      await bloog.write(saveFile);
    } else if (flag == "-h") {
      help();
    } else {
      help();
      throw Error("invalid flag");
    }
  } catch (error) {
    console.error(error);
  }
}

module.exports = cli;
