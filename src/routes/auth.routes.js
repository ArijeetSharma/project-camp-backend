import { Router } from "express";
import {changeCurrentPassword, getCurrentUser, login,logoutUser,refreshAccessToken,registerUser, resendEmailVerification,forgotPasswordRequest, resetForgotPassword, verifyEmail} from "../controllers/auth.controllers.js";
import { validate } from "../middleware/validator.middleware.js";
import { userChangeCurrentPasswordValidator, userForgotPasswordValidator, userRegisterValidator } from "../validators/index.js";
import { userLoginValidator } from "../validators/index.js";
import { verifyJWT } from "../middleware/auth.middleware.js";


const router = Router();


//unsecure routes
router.route("/register").post(userRegisterValidator(),validate,registerUser);
router.route("/login").post(userLoginValidator(), validate ,login);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/forgot-password").post(userForgotPasswordValidator(),validate,forgotPasswordRequest);
router.route("/reset-password/:resetToken").post(userForgotPasswordValidator(),validate,resetForgotPassword);


//secure routes
router.route("/logout").post(verifyJWT,logoutUser);
router.route("/current-user").post(verifyJWT,getCurrentUser);
router.route("/change-password").post(verifyJWT,userChangeCurrentPasswordValidator(),validate,changeCurrentPassword);
router.route("/resend-email-verification").post(verifyJWT,resendEmailVerification);

export default router;