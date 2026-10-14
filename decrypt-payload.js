const { importKeyPair, decryptWithPrivateKey } = require("./lib");
const fs = require("fs");
const { normalizeJsonInput } = require("./utils");

const main = async () => {
	const privateKeyPem = fs.readFileSync("encrypt_private_key.pem", "utf-8");
	const algorithm = {
		name: "RSA-OAEP",
		modulusLength: 2048,
		publicExponent: new Uint8Array([1, 0, 1]),
		hash: "SHA-256",
	};
	const encryptionKeypair = await importKeyPair(privateKeyPem, algorithm, [
		"decrypt",
	]);

	const encryptedPayloadStr = fs.readFileSync("encrypted_payload.txt", "utf-8");
	const encryptedPayload = normalizeJsonInput(encryptedPayloadStr);

	const decrypted = await decryptWithPrivateKey(
		encryptionKeypair.privateKey,
		encryptedPayload,
	);

	const decryptedPayload = {
		gameId: decrypted.halloweenState.id,
		selectedPositions: decrypted?.halloweenState?.halloweenPositions
			.flat()
			.map((item) => ({
				id: item.id,
				score: item.score,
				symbolType: item.symbolType,
				isSelected: false,
			})),
	};
	console.log("decryptedPayload:");
	console.log(decryptedPayload);

	fs.writeFileSync("decrypted.json", JSON.stringify(decryptedPayload));

	return;
};

main();
