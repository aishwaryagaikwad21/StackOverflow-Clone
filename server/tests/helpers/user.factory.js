import bcrypt from "bcryptjs";
import User from "../../models/auth.js";
import { userFixture } from "../fixtures/user.fixture.js";

export const buildUser = (overrides = {}) => {

    return {
        ...userFixture,
        ...overrides
    };
};

export const createTestUser = async (overrides = {}) => {

    const userData = buildUser(overrides);

    const hashedPassword = await bcrypt.hash(
        userData.password,
        10
    );

    const user = await User.create({
        ...userData,
        password: hashedPassword
    });

    return user;
};