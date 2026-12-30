import test, {before, beforeEach, afterEach, after} from 'node:test'
import assert from "node:assert/strict";
import mongoose from "mongoose";

import {connectTestDB, clearTestDB, disconnectTestDB} from '../setup/testDb.js'

before(async () => {
    console.log("Executing before()");
    await connectTestDB();
});

beforeEach(async () => {
    console.log("Executing beforeEach()");
    await clearTestDB();
});

afterEach(async () => {
    console.log("Executing afterEach()");
    await clearTestDB();
});

after(async () => {
    console.log("Executing after()");
    await disconnectTestDB();
});

//test 1
test("Test database connection should be active", () => {

    console.log("Executing Test 1");

    assert.equal(mongoose.connection.readyState, 1);
});

//test 2
test("Connected database should be the test database", () => {

    console.log("Executing Test 2");

    assert.equal(
        mongoose.connection.name,
        "stackoverflow_test"
    );
});