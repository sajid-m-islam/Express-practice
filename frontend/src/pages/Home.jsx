export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
            <div className="max-w-2xl w-full text-center">
                <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
                    Welcome to Messages
                </h1>
                <p className="text-xl text-gray-700 mb-8">
                    Share your thoughts, ideas, and messages with our community.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="text-4xl mb-3">💬</div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">
                            Share
                        </h3>
                        <p className="text-gray-600">
                            Post your messages instantly
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="text-4xl mb-3">✏️</div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">
                            Edit
                        </h3>
                        <p className="text-gray-600">
                            Update your messages anytime
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="text-4xl mb-3">🌍</div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">
                            Connect
                        </h3>
                        <p className="text-gray-600">
                            Build community with others
                        </p>
                    </div>
                </div>
                <a
                    href="/messages"
                    className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
                >
                    Get Started →
                </a>
            </div>
        </div>
    );
}
