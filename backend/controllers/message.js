const Chat = require("../models/chat");
const Message = require("../models/message");

const createMessage = async (req, res) => {
	console.log("Request body:", req.body);
	const { message, chatId } = req.body;
	console.log("message: ",message);
	console.log("chatid: ",chatId);
	console.log("user id: ",req.id);
	if (message) {
		const newMessage = await Message.create({
			sender: req.id,
			message: message,
			chat: chatId,
		});
		const chat = await Chat.findByIdAndUpdate(chatId, {
			latestMessage: newMessage._id,
		});
		const fullMessage = await Message.findById(newMessage._id)
			.populate("sender", "-password")
			.populate({
				path: "chat",
				populate: { path: "users groupAdmin", select: "-password" },
			});
		return res.status(201).json({ data: fullMessage });
	} else {
		return res.status(400).json({ message: "Message not provide" });
	}
};
//

const allMessage = async (req, res) => {
	const chatId = req.params.chatId;
	const messages = await Message.find({ chat: chatId })
		.populate("sender", "-password")
		.populate("chat");
	return res.status(200).json({ data: messages });
};
const clearChat = async (req, res) => {
	const chatId = req.params.chatId;
	await Message.deleteMany({ chat: chatId });
	return res.status(200).json({ message: "success" });
};

module.exports = { createMessage, allMessage, clearChat };
