import { useState } from "react";

export default function MessageCard({ messageData, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [updatedMessage, setUpdatedMessage] = useState(messageData.message);

    const handleSave = () => {
        onUpdate(messageData.id, updatedMessage);
        setIsEditing(false);
    };

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-purple-500 flex flex-col">
            <div className="flex-grow">
                <p className="text-purple-600 font-bold text-lg mb-2">
                    {messageData.username || "Anonymous"}
                </p>
                {isEditing ? (
                    <textarea
                        value={updatedMessage}
                        onChange={(e) => setUpdatedMessage(e.target.value)}
                        className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        rows="3"
                    />
                ) : (
                    <p className="text-gray-700 text-base leading-relaxed mb-4">
                        {messageData.message}
                    </p>
                )}
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mt-4">
                {isEditing ? (
                    <>
                        <button
                            onClick={handleSave}
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200"
                        >
                            Save
                        </button>
                        <button
                            onClick={() => {
                                setIsEditing(false);
                                setUpdatedMessage(messageData.message);
                            }}
                            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200"
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200"
                        >
                            Edit
                        </button>
                        <button
                            onClick={onDelete}
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200"
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
