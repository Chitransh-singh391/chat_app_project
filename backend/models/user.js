const mongoose = require("mongoose");

const db_link='mongodb+srv://nitiraj2017:GgkhCylfcU0ujR3E@fooddb.7dq8x.mongodb.net/?retryWrites=true&w=majority&appName=fooddb'
mongoose.connect(db_link)
.then(function(db){
    //console.log(db);
    console.log('review db connected');
})
.catch(function(err){
    console.log(err);
});

const userSchema = new mongoose.Schema(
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
	}
);

const User = mongoose.model("User", userSchema);
module.exports = User;
