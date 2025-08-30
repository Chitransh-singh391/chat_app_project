const mongoose = require("mongoose");
const emailValidator=require('email-validator');
const crypto = require('crypto');
const bcrypt = require("bcryptjs");

const db_link='mongodb+srv://nitiraj2017:GgkhCylfcU0ujR3E@fooddb.7dq8x.mongodb.net/?retryWrites=true&w=majority&appName=fooddb'
mongoose.connect(db_link)
.then(function(db){
    //console.log(db);
    console.log('review db connected');
})
.catch(function(err){
    console.log(err);
});


const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:function(){
            return emailValidator.validate(this.email);
        }
    },
    password:{
        type:String,
        required:true,
        minLength:8
    },
    confirmpassword:{
        type:String,
        required:true,
        minLength:8,
        validate:function(){
            return this.confirmpassword==this.password 
        }
    },//dhttp://localhost:3000/resetpassword/aab6e83f762a7934ead81582064ac211b7b6f434e600cf1e6eb61b5134c5a853
    role:{
        type:String,
        enum:['admin','user','restaurantowner','deliveryboy'],
        default:'user'
    },
    profileImage:{
        type:String,
        default:'img/users/default.jpeg'
    },
    passwordChangedAt: Date,
    resetToken:String,
    passwordResetTokenExpires: Date
});


userSchema.pre('save',function(){
    this.confirmpassword=undefined;
});

/*const userSchema = new mongoose.Schema(
	{
		firstName: {
			type: String,
			required: true,
		},
		lastName: {
			type: String,
			required: true,
		},
		password: {
			type: String,
			required: true,
		},
		email: {
			type: String,
			required: true,
			unique: true,
		},
		image: {
			type: String,
			default:
				"https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg",
		},
	},
	{
		timestamps: true,
	}*/
//);

const User = mongoose.model("User", userSchema);
module.exports = User;
