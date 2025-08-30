const express = require("express");
const router = express.Router();
const authControllers = require("../controllers/auth");
const wrapAsync = require("../middlewares/wrapAsync");

router.post("/signup", wrapAsync(authControllers.registerUser));
router.post("/signin", wrapAsync(authControllers.loginUser));
router.post("/forgetpassword",wrapAsync(authControllers.forgetpassword))
router.patch("/resetpassword/:token",wrapAsync(authControllers.resetpassword))
//router.route('/forgetpassword').post(forgetpassword)
//router.route('/resetpassword/:token').patch(resetpassword)dd

//http://localhost:9000/resetpassword/cc33a412bf4a6735a4de650f0da7ec62993c11fdd98073f15864d39d20510e4e

//http://localhost:9000/resetpassword/266489170c2a74e776e928870df46f17f5ecd354c8ba3ada10827df6b0fff919

//
module.exports = router;
