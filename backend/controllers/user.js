const User = require("../models/user");

const getAuthUser = async (req, res) => {
	console.log("Request headers:", req.headers);
	//console.log("req.user:", req.user);
	let id=req.id;
	let user=await User.findById(id);
	//!req.user
	if (!user) {
		return res.status(404).json({ message: `User Not Found` });
	}
	res.status(200).json({
		data: user,
	});
};

module.exports.getUser=async function getUser(req,res){
    //console.log(req.id);
    let id=req.id;
    //console.log("khjhgfy");
    //let allusers=await userModel.find();
    let user=await userModel.findById(id);
    if(user){
        return res.json(user);
    }
    else{
        return res.json({
            message:'user nooooot found'
        });
    }
}

//const getAllUsers = async (req, res) => {
	//let id=req.id;
	//const allUsers = await User.find({ _id: { $ne: req.user._id } })
	//	.select("-password")
	//	.sort({ _id: -1 });
	//res.status(200).send({ data: allUsers });
//};
const getAllUsers=async function getAllUser(req,res){
	//let id=req.id;
    let users=await User.find();
    if(users){
        res.json({
            message:"user retrieved",
            data:users
        });
    }
    //res.send("user id received");  
    else{
        res.json({
            message:"user not found"
        });
    }
}
//

module.exports = { getAuthUser, getAllUsers };
