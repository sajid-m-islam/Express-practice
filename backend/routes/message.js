const express = require("express");
const {
    getMessages,
    addMessage,
    updateMessage,
    deleteMessage,
} = require("../db/messageDB");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const messages = await getMessages();
        res.status(200).json(messages);
    } catch (error) {
        console.error("Failed to get messages", error);
        res.status(500).json({ message: "Error getting messages" });
    }
});

router.post("/post", async (req, res) => {
    try {
        const { username, message } = req.body;
        const newMessage = await addMessage(username, message);
        res.status(200).json(newMessage);
    } catch (error) {
        console.error("Failed to create new message", error);
        res.status(500).json({ message: "Error creating new message" });
    }
});

router.delete("/delete/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await deleteMessage(id);
        res.status(200).json({ success: true, deletedId: id });
    } catch (error) {
        console.error("Failed to delete message", error);
        res.status(500).json({ message: "Error deleting message" });
    }
});

router.put("/update/:id", async (req, res) => {
    const { id } = req.params;
    const { newMessage } = req.body;

    try {
        await updateMessage(id, newMessage);
        res.status(200).json({ success: true, message: newMessage });
    } catch (error) {
        console.error("Failed to update message", error);
        res.status(500).json({ message: "Failed to update message" });
    }
});

module.exports = router;
