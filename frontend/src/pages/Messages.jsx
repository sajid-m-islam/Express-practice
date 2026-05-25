import axios from "axios";
import { useEffect, useState } from "react";
import MessageCard from "../components/MessageCard";

export default function Messages() {
    const [messages, setMessages] = useState([]);
    const [newUsername, setNewUsername] = useState("");
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getMessages = async () => {
            try {
                const response = await axios("http://localhost:5000/messages");
                setMessages(response.data);
            } catch (error) {
                console.error("Failed to fetch messages", error);
            } finally {
                setLoading(false);
            }
        };

        getMessages();
    }, []);

    const addMessage = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/messages/post",
                { username: newUsername, message: newMessage },
            );
            setMessages((prev) => [...prev, response.data]);
            setNewMessage("");
            setNewUsername("");
        } catch (error) {
            console.error("Failed to create new message", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/messages/delete/${id}`);
            setMessages((prev) => prev.filter((m) => m.id !== id));
        } catch (error) {
            console.error("Failed to delete message", error);
        }
    };

    const handleUpdate = async (id, updatedMessage) => {
        try {
            const response = await axios.put(
                `http://localhost:5000/messages/update/${id}`,
                {
                    newMessage: updatedMessage,
                },
            );
            setMessages((prev) =>
                prev.map((m) =>
                    m.id === id ? { ...m, message: response.data.message } : m,
                ),
            );
        } catch (error) {
            console.error("Failed to update message", error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-gray-800 mb-2">
                        💬 Messages
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Share your thoughts with the community
                    </p>
                </div>

                {/* Add Message Form */}
                <div className="bg-white rounded-lg shadow-lg p-8 mb-12 border-t-4 border-purple-600">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Share a Message
                    </h2>
                    <form onSubmit={addMessage} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                value={newUsername}
                                onChange={(e) => setNewUsername(e.target.value)}
                                placeholder="Enter your name"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">
                                Message
                            </label>
                            <textarea
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Enter your message here"
                                rows="4"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                            Post Message
                        </button>
                    </form>
                </div>

                {/* Messages Display */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-purple-600"></div>
                    </div>
                ) : messages.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-lg shadow">
                        <p className="text-gray-500 text-xl">
                            No messages yet. Be the first to share!
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {messages.map((m) => (
                            <MessageCard
                                key={m.id}
                                messageData={m}
                                onDelete={() => handleDelete(m.id)}
                                onUpdate={handleUpdate}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
