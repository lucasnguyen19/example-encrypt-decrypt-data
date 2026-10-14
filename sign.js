const {
	signWithPrivateKey,
	importKeyPair,
} = require("./lib");
const fs = require("fs");

const main = async () => {
	const privateKeyPem = fs.readFileSync("sign_private_key.pem", "utf-8");

	const algorithm = {
		name: "RSASSA-PKCS1-v1_5",
		modulusLength: 2048,
		publicExponent: new Uint8Array([1, 0, 1]),
		hash: "SHA-256",
	};
	const signingKeypair = await importKeyPair(
		privateKeyPem,
		algorithm,
		["sign"],
	);
	const payloadStr = fs.readFileSync("decrypted.json", "utf-8");
	const payload = JSON.parse(payloadStr);

	const signature = await signWithPrivateKey(
		signingKeypair.privateKey,
		payload,
	);

	const result = {
		payload,
		signature,
	};
	console.log("Result:");
	console.log(result);

	fs.writeFileSync("signed_result.json", JSON.stringify(result));
};

main();
