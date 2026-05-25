const { db } = require("../firebase");
const {
    collection,
    getDocs,
    doc,
    addDoc,
    getDoc,
    updateDoc,
    deleteDoc,
} = require("firebase/firestore");

const getMessages = async () => {
    try {
        const snapshot = await getDocs(collection(db, "Messages"));
        const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
        return data;
    } catch (error) {
        console.error("Failed to fetch messages", error);
        return [];
    }
};

const addMessage = async (username, message) => {
    try {
        const docRef = await addDoc(collection(db, "Messages"), {
            username: username,
            message: message,
        });
        return {
            id: docRef.id,
            username: username,
            message: message,
        };
    } catch (error) {
        console.error("Failed to create new message", error);
    }
};

const updateMessage = async (id, newMessage) => {
    try {
        await updateDoc(doc(db, "Messages", id), {
            message: newMessage,
        });
        return newMessage;
    } catch (error) {
        console.error("Failed to update message", error);
    }
};

const deleteMessage = async (id) => {
    try {
        await deleteDoc(doc(db, "Messages", id));
        return true;
    } catch (error) {
        console.error("Failed to delete message", error);
    }
};

module.exports = {
    getMessages,
    addMessage,
    updateMessage,
    deleteMessage,
};
