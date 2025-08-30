const User = require("../models/user");
const bcrypt = require("bcryptjs");
const express=require("express");
const nodemailer = require("nodemailer");
const jwt=require('jsonwebtoken');
const crypto = require('crypto');
const sendEmail = require('./../utils/email.js');
const JWT_KEY = process.env.JWT_SECRET;
const { generateToken } = require("../config/jwtProvider");


//const express=require("express");
//const userModel=require('../models/usermodel');
//const jwt=require('jsonwebtoken');
//const nodemailer = require("nodemailer");
//const {JWT_KEY}=require('../secrets.js');
//const sendEmail = require('./../utils/email.js');
//const crypto = require('crypto');
//const path = require('path');
//getSignup

//const registerUser = async (req, res, next) => {
//	let { firstName, lastName, email, password } = req.body;
//	const existingUser = await User.findOne({ email: email });
//	sendEmail({
//		email: email,
//		subject: 'welcome to the app',
//		message: 'thanks for choosing our app'
//	});
//	if (existingUser) {
//		return res.status(400).json({ message: `User Already Exist` });
//	}
//	password = bcrypt.hashSync(password, 8);
//	const userData = new User({
//		firstName,
//		lastName,
//		email,
//		password,
//	});
//	const user = await userData.save();
//	const jwt = generateToken(user._id);
//	res.status(200).json({
//		message: "Registration Successfully",
//		token: jwt,
//	});
//};

//const loginUser = async (req, res) => {
//	let { email, password } = req.body;
//	let user = await User.findOne({ email: email });
//	if (!user) {
//		return res.status(404).json({ message: `User Not Found` });
//	}
//	const isPasswordValid = bcrypt.compareSync(password, user.password);
//	if (!isPasswordValid) {
////		return res.status(401).json({ message: "Invalid Password" });
//	}
//	const jwt = generateToken(user._id);
//	user.password = null;
//	res.status(200).json({
//		message: "Login Successfully",
//		data: user,
//		token: jwt,
//	});
//};

const forgetpassword = async function forgetpassword(req,res,next){
    try{
        const user = await User.findOne({email: req.body.email});
        if(user){
            //const resetToken = user.createResetToken();
            const resetToken = generateToken(user._id);
            await user.save({validateBeforeSave :false});
            const reseturl = `${req.protocol}://${req.get('host')}/resetpassword/${resetToken}`;
            const message = `we have received a password reset requset. please use the below link to reset your password\n\n${reseturl}\n\nthis resetpassword link will be valid only for 10 mintues`
            //let obj = {
            //    resetPasswordLink:reseturl,
            //    email:email
            //}
            try{
            //    sendEmail("resetpassword",obj);
                await sendEmail({
                    email: user.email,
                    subject: 'passwoed change requset received',
                    message: message
                });

                res.status(200).json({
                    status: 'success',
                    message: 'password reset link send to the user email'
                });
            }
            catch(err){
                user.resetToken = undefined;
                user.passwordResetTokenExpires = undefined;
                user.save({validateBeforeSave: false});
                console.log("what are you doing");
                

                res.status(500).json({
                    message: err.message
                });

            //d

//http://localhost:9000/resetpassword/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGFlYjczYThhMDg5N2NlZmFmNDM4NjMiLCJpYXQiOjE3NTYzNjQyOTcsImV4cCI6MTc1NjUzNzA5N30.Jm5pKPMZ2DTcUHEv94lFhl6BnSqHBgzW4MoOETSySXY

            }
            
        }
        else{
            return res.status(500).json({
                message:"please signup"
            });
        }
    }
    catch(err){
        res.json({
            message:err.message
        });
    }
}
const isAuthorised=async function isAuthorised(roles){
    return function(req,res,next){
        if(roles.includes(req.role)==true){
            next();
        }
        else{
            res.status(401).json({
                message:"operaaaaaation not allowed"
            });
        }
    }
}

const resetpassword = async (req,res,next)=>{
    const token = crypto.createHash('sha256').update(req.params.token).digest('hex');
    console.log(token);
    
    const user = await User.findOne({resetToken: token});
    console.log(user);
    //console.log(user.resetToken);
    
    if(!user){
        return res.status(400).send({message:"user not found please register"})
    }

    user.password = req.body.password;
    user.confirmpassword = req.body.confirmpassword;
    //user.confirmpassword = undefined;
    user.resetToken = undefined;
    user.passwordResetTokenExpires = undefined;
    user.passwordChangedAt = Date.now();

    user.save();

    let uid=user['_id'];//unique id
    let uni_token=jwt.sign({payload:uid},JWT_KEY);
    res.cookie('login',uni_token,{httpOnly:true});
    console.log("login successfully");

    return res.json({
                
        message:'user has loggedin',
        userDetails:user
    });

}

//
// 
const registerUser=async function signup(req,res){
try{
    let dataObj=req.body;
    console.log("yes it is me");
    
    let user=await User.create(dataObj);
        //console.log('backend',user);
    //sendEmail("signup",user);
    if(user){

        return res.json({
            message:"user signed up",
            data:user
        });
    }
    
    else{
        res.json({
            message:"error while signup"
        });
    }
    
}
catch(err){
    res.json({
        message:err.message
    });
}
}

//module.exports.getlogin 
// 

//login user
const loginUser=async function login(req,res){
    try{
    let data=req.body;
    if(data.email){
    console.log("hello");
        
    let user=await User.findOne({email:data.email});
    if(user){
        //bcrypt -> compare
        if(user.password==data.password){
            let uid=user['_id'];//unique id
            let token=jwt.sign({payload:uid},JWT_KEY);
            res.cookie('login',token,{httpOnly:true});
            console.log("login successfully");
            //window.location.assign("index.html");
            return res.json({
                "status":"success",
                message:"true",
                userDetails:data
            });
        }
        else{
            //return res.message('wrong credentials');
            return res.json({
                "status":"not success",
                message:'wrong credentials'
            })
        }
    }
    else{
        return res.json({
            message:'user not found'
        })
    }
    }
    else{
        return res.json({
            message:'empty field found'
        });
    }
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        });
    }
}


module.exports.logout=function logout(req,res){
    res.cookie('login',' ',{maxAge:1});
    res.json({
        message:"user logged out successfully"
    });
}


module.exports = { registerUser, loginUser, forgetpassword, resetpassword,isAuthorised };