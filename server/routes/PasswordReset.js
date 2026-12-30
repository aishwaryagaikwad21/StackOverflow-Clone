import express from 'express'
import { 
    requestOtpController, 
    verifyOtpController,
    resetPasswordController } from '../controller/PasswordReset.controller.js'

const router = express.Router();

router.post('/request-otp', requestOtpController)
router.post('/verify-otp', verifyOtpController)
router.post('/new-password', resetPasswordController)


export default router