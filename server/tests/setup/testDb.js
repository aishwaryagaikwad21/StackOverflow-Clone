import mongoose from "mongoose";

const TEST_DB_NAME = "stackoverflow_test";

// 1. Connect to the test database
export const connectTestDB = async () => {

    if (process.env.NODE_ENV !== "test") {
        throw new Error("Not running in test environment");
    }

    if (!process.env.MONGODB_TEST_URL) {
        throw new Error("MONGODB_TEST_URL is not configured");
    }

    if (mongoose.connection.readyState !== 0) {
        throw new Error("An existing database connection is active");
    }

    await mongoose.connect(process.env.MONGODB_TEST_URL, {
        dbName: TEST_DB_NAME
    });

    if (mongoose.connection.name !== TEST_DB_NAME) {
        await mongoose.disconnect();
        throw new Error("Connected to an incorrect database");
    }

    console.log("Test database connected successfully");
};


// 2. Clear test database records
export const clearTestDB = async () => {

    if (
        process.env.NODE_ENV !== "test" ||
        mongoose.connection.readyState !== 1 ||
        mongoose.connection.name !== TEST_DB_NAME
    ) {
        throw new Error("Unsafe database cleanup operation");
    }

    const collections = mongoose.connection.collections;

    for (const collection of Object.values(collections)) {
        await collection.deleteMany({});
    }

    console.log("Test database cleared successfully");
};


// 3. Disconnect from the test database
export const disconnectTestDB = async () => {

    await mongoose.disconnect();

    console.log("Test database disconnected successfully");
};