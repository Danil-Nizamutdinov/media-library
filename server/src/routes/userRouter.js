const Router = require("express");
const userController = require("../controllers/userController");
const router = new Router();

router.post("/registration/start", userController.startRegistration);
router.post("/registration/verify", userController.verifyRegistration);
router.post("/login/start", userController.startLogin);
router.post("/login/verify", userController.verifyLogin);
router.post("/registration/resend_code", userController.resendVerificationCode);
router.post("/logout", userController.logout);
router.get("/refresh", userController.refresh);

module.exports = router;
