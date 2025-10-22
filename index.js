import { useState } from 'react';

export default function Home() {
  const [plan, setPlan] = useState(null);

  const generatePlan = () => {
    const demoPlan = {
      summary: "Start a T-Shirt business in Assam targeting youth and college students.",
      steps: [
        "Register your business and GST",
        "Find suppliers for blank T-shirts",
        "Create a small design studio",
        "Market on Instagram & WhatsApp",
        "Start online sales via Shopify/Instagram"
      ],
      cost: "Estimated initial cost: ₹50,000 – ₹70,000",
      marketing: "Use Instagram Reels, College Collaborations, Local Influencers"
    };
    setPlan(demoPlan);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-animated text-gray-800">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-2">StartupPlan.AI</h1>
        <p className="text-lg text-gray-700">Start Any Business — Powered by AI</p>
      </header>

      <main className="flex flex-col items-center w-full px-4">
        <input
          type="text"
          placeholder="Type your business idea..."
          className="p-3 w-full max-w-md rounded-lg border border-gray-300 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={generatePlan}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Generate Plan
        </button>

        {plan && (
          <div className="mt-8 max-w-md bg-white rounded-xl shadow-lg p-6 text-gray-800 animate-fadeInSlide">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Demo Business Plan</h2>
            <p className="mb-3"><strong>Summary:</strong> {plan.summary}</p>
            <p className="mb-3"><strong>Steps:</strong></p>
            <ul className="list-disc list-inside mb-3">
              {plan.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
            <p className="mb-3"><strong>Estimated Cost:</strong> {plan.cost}</p>
            <p><strong>Marketing Tips:</strong> {plan.marketing}</p>
          </div>
        )}
      </main>

      <footer className="mt-auto py-6 text-center text-gray-600">
        © 2025 AI Business Starter Kit | Powered by StartupPlan.AI
      </footer>

      <style jsx>{`
        .animate-fadeInSlide {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInSlide 0.8s forwards;
        }
        @keyframes fadeInSlide {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
