const readline = require("readline");

const arrayBufferToBase64 = (arraybuffer) => {
	const buffer = Buffer.from(arraybuffer);
	return buffer.toString("base64");
};

const base64ToArrayBuffer = (base64) => {
	return Uint8Array.from(Buffer.from(base64, "base64")).buffer;
};

/**
 * Normalize terminal input into a plain JSON object string.
 * Supports:
 *  - Plain JSON:                 {"a":"b"}
 *  - Stringified JSON:           "{\"a\":\"b\"}"
 *  - Escaped JSON without quotes: {\"a\":\"b\"}
 *  - Single-quoted JSON:         '{"a":"b"}'
 * Returns null if the input can't be parsed into an object.
 */
const normalizeJsonInput = (input) => {
  let text = input.trim();
  if (text.startsWith("'") && text.endsWith("'")) {
    text = text.slice(1, -1).trim();
  }

  const toObjectString = (value) => {
    // Unwrap nested stringification, e.g. "\"{...}\""
    for (let i = 0; i < 3 && typeof value === "string"; i++) {
      value = JSON.parse(value);
    }
    return value !== null && typeof value === "object"
      ? JSON.stringify(value)
      : null;
  };

  const attempts = [
    () => toObjectString(text), // plain or stringified JSON
    () => toObjectString(JSON.parse(`"${text}"`)), // escaped JSON without outer quotes
  ];

  for (const attempt of attempts) {
    try {
      const result = attempt();
      if (result) return result;
    } catch {
      // try next format
    }
  }
  return null;
};

const promptInput = (question) => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    process.stdout.write(question);

    let buffer = "";
    let timer = null;

    const finish = () => {
      clearTimeout(timer);
      rl.close();
      resolve(normalizeJsonInput(buffer) ?? buffer.trim());
    };

    rl.on("line", (line) => {
      buffer += (buffer ? "\n" : "") + line;

      if (normalizeJsonInput(buffer)) {
        finish();
        return;
      }

      // Empty line entered after input
      if (line.trim() === "" && buffer.trim()) {
        finish();
        return;
      }

      clearTimeout(timer);
      timer = setTimeout(() => {
        if (buffer.trim()) {
          finish();
        }
      }, 300);
    });
  });
};

module.exports = {
  arrayBufferToBase64,
  base64ToArrayBuffer,
  normalizeJsonInput,
  promptInput,
};
