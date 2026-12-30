import test, {
    before,
    beforeEach,
    afterEach,
    after
} from "node:test";

import assert from "node:assert/strict";
import User from "../../models/auth.js";

import {
    connectTestDB,
    clearTestDB,
    disconnectTestDB
} from "../setup/testDb.js";

import PasswordReset from '../../models/passwordReset.js'

import {
    createTestUser
} from "../helpers/user.factory.js";

import { createTestPasswordReset } from "../helpers/passwordReset.factory.js";

before(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();
});

afterEach(async () => {
    await clearTestDB();
});

after(async () => {
    await disconnectTestDB();
});

test("Should create a valid password reset record", async () => {

    // Arrange
    const user = await createTestUser();

    // Act
    const resetRecord = await createTestPasswordReset(user);

    // Assert
    assert.ok(resetRecord._id);

    assert.equal(
        resetRecord.userId.toString(),
        user._id.toString()
    );

    assert.equal(resetRecord.email, user.email);
    assert.equal(resetRecord.attempts, 0);

    const storedRecord = await PasswordReset.findById(
        resetRecord._id
    );

    assert.ok(storedRecord);
});