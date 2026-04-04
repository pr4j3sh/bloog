const { GUIDELINES } = require("./consts");
const fs = require("node:fs/promises");

const AI = require("@pr4j3sh/ai");

class Bloog {
  constructor(payload) {
    if (payload.topic) {
      this.prompt = `
Write a detailed blog post on the topic: ${payload.topic}

${GUIDELINES}
`;
    } else if (payload.content) {
      this.prompt = `
Write a detailed blog post referring to this content:

${payload.content}

${GUIDELINES}
`;
    }

    this.filePath = `blog-${Date.now()}.md`;
    this.response = "";
  }

  async generate() {
    try {
      const ai = new AI(this.prompt);
      await ai.ollama();
      this.response = ai.response;
      return this;
    } catch (error) {
      throw Error(error);
    }
  }

  async write(filePath = this.filePath) {
    try {
      await fs.writeFile(filePath, this.response);
    } catch (error) {
      throw Error(error);
    }
  }
}

module.exports = Bloog;
