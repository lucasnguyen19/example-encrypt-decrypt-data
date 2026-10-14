const {
	generateEncryptionKeypair,
	generateSigningKeypair,
	exportToPemString,
} = require("./lib");
const crypto = require("crypto");
const fs = require("fs");

const main = async () => {
	const encryptionKeypair = await generateEncryptionKeypair(crypto);
	const signingKeypair = await generateSigningKeypair(crypto);
	const requestPayload = {
		encryptionPublicKey: encryptionKeypair.publicKey,
		verificationPublicKey: signingKeypair.publicKey,
	};
	console.log("requestPayload:");
	console.log(JSON.stringify(requestPayload));

	const encryptPrivateKeyPem = await exportToPemString(encryptionKeypair.privateKey);
	fs.writeFileSync("encrypt_private_key.pem", encryptPrivateKeyPem);

	const signPrivateKeyPem = await exportToPemString(signingKeypair.privateKey);
	fs.writeFileSync("sign_private_key.pem", signPrivateKeyPem);

	return;
};

main();
