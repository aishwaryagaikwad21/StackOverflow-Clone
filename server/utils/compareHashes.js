import crypto from "node:crypto"

const compareHashes = (hash1, hash2) => { //hash1 - receieved hash and hash2 - Stored hash

    //validate both SHA-256 hexadecimal hashes
    const hashPattern = /^[a-fA-F0-9]{64}$/; //ensures that hash contains exactly 64 valid hexadecimal characters

    if(typeof hash1 !== "string" || typeof hash2 !== "string" ||  !hashPattern.test(hash1) || !hashPattern.test(hash2)){
        return false;
    }

    //convert hexadecimal strings into buffers
    const buffer1 = Buffer.from(hash1, "hex"); //crypto.timingSafeEqual() does not directly accept ordinary strings. therefore, convert hexadecimal strings into binary data using Node.js Buffer class
    const buffer2 = Buffer.from(hash2, "hex");

    // Securely compare both buffers
    return crypto.timingSafeEqual(buffer1, buffer2);
}

export default compareHashes;