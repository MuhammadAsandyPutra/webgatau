"use client";

export default function LandingPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center px-6">
            <div className="max-w-xl text-center bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-10">
                <div className="text-6xl mb-4">🌸</div>

                <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
                    Halo, Irene!
                </h1>

                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    Selamat datang di website paling tidak berguna yang pernah dibuat.
                    Tidak ada fitur, tidak ada informasi penting, dan tidak ada tujuan
                    hidup yang jelas.
                </p>

                <div className="bg-pink-50 border border-pink-200 rounded-2xl p-4 mb-6">
                    <p className="text-pink-700 font-medium">
                        ✨ Tapi semoga harimu menyenangkan ya.
                    </p>
                </div>

                <button
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-semibold shadow-lg hover:scale-105 transition"
                    onClick={() => alert("Semangat terus ya, Irene! 🌷")}
                >
                    Klik Kalau Lagi Sedih
                </button>
            </div>
        </main>
    );
}