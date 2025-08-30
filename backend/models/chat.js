const mongoose = require("mongoose");

const db_link='mongodb+srv://nitiraj2017:GgkhCylfcU0ujR3E@fooddb.7dq8x.mongodb.net/?retryWrites=true&w=majority&appName=fooddb'
mongoose.connect(db_link)
.then(function(db){
    //console.log(db);
    console.log('db connected');
})
.catch(function(err){
    console.log(err);
});

const chatSchema = mongoose.Schema(
	{
		chatName: {
			type: String,
			required: true,
			trim: true,
		},
		isGroupChat: {
			type: Boolean,
			default: false,
		},
		users: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
			},
		],
		latestMessage: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Message",
		},
		groupAdmin: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
	},
	{
		timestamps: true,
	}
);

const Chat = mongoose.model("Chat", chatSchema);
module.exports = Chat;

// Sample document
