import PasswordReset from '../../models/passwordReset.js'
import {hashOTP} from '../../utils/otpUtils.js'

import {
    TEST_OTP,
    passwordResetFixture
} from "../fixtures/passwordReset.fixture.js";

export const buildPasswordReset = (user, overrides = {}) => {

    const otpIssuedAt = new Date();

    const otpExpiresAt = new Date(
        otpIssuedAt.getTime() + 5 * 60 * 1000
    );

    return {
        ...passwordResetFixture,

        userId: user._id,
        email: user.email,

        otpHash: hashOTP(TEST_OTP, user._id),

        otpIssuedAt,
        otpExpiresAt,

        otpRequestWindowStartedAt: otpIssuedAt,

        ...overrides
    };
};

export const createTestPasswordReset = async (
    user,
    overrides = {}
) => {

    const resetData = buildPasswordReset(user, overrides);

    return await PasswordReset.create(resetData);
};