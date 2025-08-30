const express = require("express");
const router = express.Router();
const userControllers = require("../controllers/user");
const wrapAsync = require("../middlewares/wrapAsync");
const { authorization } = require("../middlewares/authorization");
const { autherizedAdmin } = require("../middlewares/autherizedAdmin");

router.get("/profile/",authorization, wrapAsync(userControllers.getAuthUser));
router.get("/users/", autherizedAdmin, wrapAsync(userControllers.getAllUsers));

module.exports = router;
//we are exporting our routes for all user related operation