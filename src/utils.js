const fs = require("node:fs/promises");

async function read(filePath) {
  try {
    const res = await fs.readFile(filePath, { encoding: "utf8" });
    return res;
  } catch (error) {
    throw Error(error);
  }
}

function help() {
  const message = `
usage: bloog [-t <topic>] [-f <path>] [-h]
  -t  topic of the blog
  -f  path to reference file
  -h  help message
`;

  console.log(message);
}

module.exports = { read, help };
