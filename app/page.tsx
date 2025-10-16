import Image from "next/image";
import ChatBox from "@/components/ChatBox";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50 shadow-sm">
  <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-center gap-10">
          {/* Hero Text */}
          <div className="flex-1 flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              AI-Powered Customer Service Platform
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mb-10">
              Automating customer support with OpenAI integration — built with Next.js and deployed via CI/CD.
            </p>
          </div>

          {/* Hero Illustration */}
          <div className="flex-1 flex justify-center md:justify-end">
            <Image
              src="/hero-support-ai.png"
              alt="AI customer support illustration"
              width={600}
              height={400}
              className="rounded-2xl shadow-md w-full h-auto max-w-md md:max-w-lg"
              priority
            />
          </div>
        </div>
      </section>

        {/* Enhanced Chatbot Section */}
        <div className="flex flex-col items-center w-full pb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center flex items-center gap-2 animate-fade-in">
            <span role="img" aria-label="robot">🤖</span> Try the Chatbot
          </h2>
          <div className="w-full max-w-4xl bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-6 transition-shadow hover:shadow-2xl border border-gray-200 animate-fade-in mx-[30%]">
            <ChatBox />
          </div>
        </div>
    </main>
  );
}
