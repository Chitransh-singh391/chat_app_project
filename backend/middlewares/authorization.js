const { getUserIdFromToken } = require("../config/jwtProvider");
const User = require("../models/user");
const jwt=require('jsonwebtoken');
const wrapAsync = require("./wrapAsync");
const JWT_KEY = process.env.JWT_SECRET;

/*const authorization = wrapAsync(async (req, res, next) => {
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
*/

const authorization = async function protectRoute(req, res, next) {
    try {
        let token;
        console.log(req.cookies?.login); // use optional chaining
        if (req.cookies && req.cookies.login) {
            token = req.cookies.login;
            console.log(token);
            let payload = jwt.verify(token, JWT_KEY);
            if (payload) {
                const user = await User.findById(payload.payload);
                req.role = user.role;
                req.id = user.id;
                next();
            } else {
                return res.json({
                    message: 'user not verified'
                });
            }
        } else {
            const client = req.get('User-Agent');
            if (client.includes("Mozilla") == true) {
                return res.redirect('/login');
            }
            return res.json({
                message: 'please login'
            });
        }
    } catch (err) {
        console.log("but why");
        res.json({
            message: err.message
        });
    }
}

//

module.exports = { authorization };
//        res.json({
 //           message:err.message
//        });
//    }
//}

//

module.exports = { authorization };
