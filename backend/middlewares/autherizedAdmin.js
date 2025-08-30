
const { getUserIdFromToken } = require("../config/jwtProvider");
const User = require("../models/user");
const jwt=require('jsonwebtoken');
const wrapAsync = require("./wrapAsync");
const JWT_KEY = process.env.JWT_SECRET;

const autherizedAdmin = wrapAsync(async (req, res, next) => {
	let token = req.headers.authorization?.split(" ")[1];
	if (!token && req.cookies?.login) {
		token = req.cookies.login;
	}
	console.log(token);
	if (!token) {
		return res.status(404).send({ message: "Token not found" });
	}
	const userId = getUserIdFromToken(token);
	if (userId) {
		req.user = await User.findById(userId).select("-password");
	}
	next();
});


module.exports = { autherizedAdmin };