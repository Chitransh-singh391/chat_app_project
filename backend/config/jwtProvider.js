const jwt = require("jsonwebtoken");
const crypto = require('crypto');
const JWT_SECRET = process.env.JWT_SECRET;

/*const generateToken = (userId) => {
	const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "48h" });
	return token;
};
const getUserIdFromToken = (token) => {
	const decodedToken = jwt.verify(token, JWT_SECRET);
	return decodedToken.userId;
}; d

//http://localhost:9000/resetpassword/70f904a5944bade5e9f536f522226bb36e2cadb1f880ffb486035fe80f2e72e6
*/

const generateToken=function(){
    //creating unique token using npm i crypto
    const resetToken=crypto.randomBytes(32).toString('hex');
    //this.resetToken = resetToken;
    this.resetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    this.passwordResetTokenExpires = Date.now() + 10 *60*1000;
    //console.log(resetToken,this.resetToken);
    
    return resetToken;
}

const getUserIdFromToken=function(password,confirmpassword){
    this.password=password;
    this.confirmpassword=confirmpassword;
    this.resetToken=undefined;
}



module.exports = {
	generateToken,
	getUserIdFromToken,
};
