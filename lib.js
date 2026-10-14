const crypto = require("crypto");
const { arrayBufferToBase64, base64ToArrayBuffer } = require("./utils");

const exportPublicKey = async (crypto, keypair) => {
	const exported = await crypto.subtle.exportKey("spki", keypair.publicKey);
	return arrayBufferToBase64(exported);
};

const exportToPemString = async (cryptoKey) => {
	// Use 'spki' for public keys or 'pkcs8' for private keys
	const format = cryptoKey.type === "public" ? "spki" : "pkcs8";

	const exported = await crypto.subtle.exportKey(format, cryptoKey);

	// Convert ArrayBuffer to a Base64 string
	const base64String = Buffer.from(exported).toString("base64");

	return base64String;

	// // Optional: Wrap it in standard PEM headers
	// const type = cryptoKey.type.toUpperCase();
	// return `-----BEGIN ${type} KEY-----\n${base64String}\n-----END ${type} KEY-----`;
};

const generateEncryptionKeypair = async (crypto) => {
	try {
		const keypair = await crypto.subtle.generateKey(
			{
				name: "RSA-OAEP",
				modulusLength: 2048,
				publicExponent: new Uint8Array([1, 0, 1]),
				hash: "SHA-256",
			},
			true,
			["encrypt", "decrypt"],
		);
		const publicKey = await exportPublicKey(crypto, keypair);
		return { publicKey, privateKey: keypair.privateKey };
	} catch (error) {
		throw new Error(
			`Generating encryption keypair failed: ${error.message || error}`,
		);
	}
};

const generateSigningKeypair = async (crypto) => {
	try {
		const keypair = await crypto.subtle.generateKey(
			{
				name: "RSASSA-PKCS1-v1_5",
				modulusLength: 2048,
				publicExponent: new Uint8Array([1, 0, 1]),
				hash: "SHA-256",
			},
			true,
			["sign", "verify"],
		);
		const publicKey = await exportPublicKey(crypto, keypair);
		return { publicKey, privateKey: keypair.privateKey };
	} catch (error) {
		throw new Error(
			`Generating signing keypair failed: ${error.message || error}`,
		);
	}
};

const decryptWithPrivateKey = async (privateKey, encryptedPayload, window) => {
	const cryptoObj = window?.crypto || crypto;
	try {
		// 1) Parse the encrypted data structure
		const encryptedJSON = JSON.parse(encryptedPayload);

		// 2) Convert base64 strings back to ArrayBuffers
		const encryptedKeyBuffer = base64ToArrayBuffer(encryptedJSON.encryptedKey);
		const ivBuffer = base64ToArrayBuffer(encryptedJSON.iv);
		const encryptedDataBuffer = base64ToArrayBuffer(
			encryptedJSON.encryptedData,
		);

		// 3) Decrypt the AES key using RSA private key
		const aesKeyBuffer = await cryptoObj.subtle.decrypt(
			{
				name: "RSA-OAEP",
			},
			privateKey,
			encryptedKeyBuffer,
		);

		// 4) Import the decrypted AES key
		const aesKey = await cryptoObj.subtle.importKey(
			"raw",
			aesKeyBuffer,
			{
				name: "AES-GCM",
				length: 256,
			},
			false,
			["decrypt"],
		);

		// 5) Decrypt the data using AES
		const decryptedBuffer = await cryptoObj.subtle.decrypt(
			{
				name: "AES-GCM",
				iv: new Uint8Array(ivBuffer),
			},
			aesKey,
			encryptedDataBuffer,
		);

		// 6) Convert back to string and parse JSON
		const decoder = new TextDecoder();
		const jsonStr = decoder.decode(decryptedBuffer);
		return JSON.parse(jsonStr);
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error) {
		throw new Error(`Decryption failed: ${error.message || error}`);
	}
};

const signWithPrivateKey = async (privateKey, data) => {
	try {
		// 1) Convert data to JSON string and encode
		const jsonStr = JSON.stringify(data);
		const encoder = new TextEncoder();
		const dataBuffer = encoder.encode(jsonStr);

		// 2) Sign the data using RSASSA-PKCS1-v1_5 (same as verification)
		const signature = await crypto.subtle.sign(
			{
				name: "RSASSA-PKCS1-v1_5",
			},
			privateKey,
			dataBuffer,
		);

		// 3) Return Base64 encoded signature
		return arrayBufferToBase64(signature);
	} catch (error) {
		throw new Error(`Signing failed: ${error.message || error}`);
	}
};

// Hàm tiện ích để làm sạch chuỗi PEM và chuyển thành Buffer
const pemToBuffer = (pemString) => {
	const base64 = pemString
		.replace(/-----BEGIN [A-Z ]+-----/g, "")
		.replace(/-----END [A-Z ]+-----/g, "")
		.replace(/\s+/g, ""); // Xóa toàn bộ dấu xuống dòng, khoảng trắng

	return Buffer.from(base64, "base64");
};

const importPrivateKey = async (
	privateKeyPem,
	algorithm,
	keyUsages,
) => {
	// 1. Chuyển đổi chuỗi PEM thành Buffer
	const privateKeyBuffer = pemToBuffer(privateKeyPem);

	// // 2. Nhập Khóa Công Khai (Thường dùng định dạng 'spki')
	// const publicKey = await crypto.subtle.importKey(
	// 	"spki",
	// 	publicKeyBuffer,
	// 	algorithm,
	// 	true, // Khóa có thể lại sau này hay không
	// 	keyUsages, // Mục đích sử dụng (ví dụ: 'verify' cho RSA/ECDSA hoặc 'encrypt')
	// );

	// 3. Nhập Khóa Bí Mật (Thường dùng định dạng 'pkcs8')
	const privateKey = await crypto.subtle.importKey(
		"pkcs8",
		privateKeyBuffer,
		algorithm,
		true,
		keyUsages,
	);

	return { privateKey };
};

/* // === VÍ DỤ SỬ DỤNG VỚI THUẬT TOÁN RSA-PSS ===
async function main() {
  const publicKeyPem = `-----BEGIN PUBLIC KEY-----
  MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA0... (chuỗi của bạn)
  -----END PUBLIC KEY-----`;

  const privateKeyPem = `-----BEGIN PRIVATE KEY-----
  MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAo... (chuỗi của bạn)
  -----END PRIVATE KEY-----`;

  // Cấu hình thuật toán phải khớp với lúc bạn tạo khóa ban đầu
  const algorithm = {
    name: 'RSA-PSS',
    hash: 'SHA-256'
  };

  try {
    const keyPair = await importKeyPair(publicKeyPem, privateKeyPem, algorithm);
    console.log('Import thành công!', keyPair);
    // Kết quả trả về gồm 2 đối tượng CryptoKey: keyPair.publicKey và keyPair.privateKey
  } catch (error) {
    console.error('Lỗi khi import khóa:', error);
  }
}

main(); */

module.exports = {
	exportPublicKey,
	exportToPemString,
	generateEncryptionKeypair,
	generateSigningKeypair,
	decryptWithPrivateKey,
	signWithPrivateKey,
	pemToBuffer,
	importKeyPair: importPrivateKey,
};
