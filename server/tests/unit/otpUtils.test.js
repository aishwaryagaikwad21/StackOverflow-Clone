import test from "node:test"; //to define and execute tests
import assert from "node:assert/strict"; //provide methods to verify whether a condition is satisfied

process.env.OTP_SECRET = "unit-testing-secret-only";

import { generateOTP, hashOTP } from "../../utils/otpUtils.js";

test("generateOTP should return a six-digit string", () => {

    // Arrange
    const expectedLength = 6;

    // Act
    const otp = generateOTP();

    // Assert
    assert.equal(typeof otp, "string");
    assert.equal(otp.length, expectedLength);
    assert.match(otp, /^[0-9]{6}$/);

});

//same inputs - i.e userId and otp should produce same hashes
test("Same OTP and userId should produce the same hash", () => {
    const otp = '123456'
    const userId = 'test-user-1'

    const hash1 = hashOTP(otp, userId)
    const hash2 = hashOTP(otp, userId)

    assert.equal(hash1, hash2)
})

//Different IDs and same OTPs should produce different hashes
test("Different IDs and same OTPs should produce different hashes", () => {
    const otp = '123456'
    const user1 = 'test-user-1'
    const user2 = 'test-user-2'

    const hash1 = hashOTP(otp, user1)
    const hash2 = hashOTP(otp, user2)

    assert.notEqual(hash1, hash2)
})

//Diff OTPs and same userId should produce diff hashes
test("Diff OTPs and same userId should produce diff hashes", () => {
    const otp1 = '123456'
    const otp2 = '789101'

    const user = 'test-user-1'

    const hash1 = hashOTP(otp1, user)
    const hash2 = hashOTP(otp2, user)

    assert.notEqual(hash1, hash2)
})

//hashOTP should return valid SHA-256 hexadecimal hash
test("hashOTP should return a valid SHA-256 hexadecimal hash", () => {

    const hash = hashOTP("123456", "test-user-1");

    assert.equal(typeof hash, "string");
    assert.equal(hash.length, 64);
    assert.match(hash, /^[a-f0-9]{64}$/);
});

//hash with leading zeros is hashed correctly
test('hash with leading zeros is hashed correctly', () => {
    
    const hash = hashOTP('000123', 'test-user-1')

    assert.equal(typeof hash, "string");
    assert.equal(hash.length, 64);
    assert.match(hash, /^[a-f0-9]{64}$/);
})

test("hashOTP should throw an error when OTP is missing", () => {

    // Arrange
    const otp = undefined;
    const userId = "test-user-1";

    // Act and Assert
    assert.throws(() => {
        hashOTP(otp, userId);
    });
});

test("hashOTP should throw an error when userId is missing", () => {
    assert.throws(
        () => hashOTP("123456", undefined),
        { message: "otp or userId is missing" }
    );
});