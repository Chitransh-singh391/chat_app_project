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


const messageSchema = mongoose.Schema(
	{
		sender: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		message: {
			type: String,
			required: true,
			trim: true,
		},
		chat: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Chat",
			required: true,
		},
	},
	{
		timestamps: true,
	}
);

const Message = mongoose.model("Message", messageSchema);

module.exports = Message;
