//Test the factory and database isolation 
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

import {
    createTestUser
} from "../helpers/user.factory.js";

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


//Test 1: Create a test user
test("Should create a test user in MongoDB", async () => {

    // Arrange and Act
    const user = await createTestUser();

    // Assert
    assert.ok(user._id);
    assert.equal(user.name, "Test User");
    assert.equal(user.email, "test@example.com");

    const storedUser = await User.findById(user._id);

    assert.ok(storedUser);
    assert.equal(storedUser.email, user.email);
});

//Verify test in isolation
test("Database should be empty before each test", async () => {

    const userCount = await User.countDocuments();

    assert.equal(userCount, 0);
});

//Verify custom overrides
test("Should create a user with custom properties", async () => {

    const user = await createTestUser({
        name: "Custom User",
        email: "custom@example.com"
    });

    assert.equal(user.name, "Custom User");
    assert.equal(user.email, "custom@example.com");
});