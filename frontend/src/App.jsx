import UploadBox from "./components/UploadBox.jsx";
import AIResponse from "./components/AIResponse";
import { useState } from "react";

export default function App() {
  const [response, setResponse] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-6">
        🧠 FOODMIND – AI Food Co-Pilot
      </h1>

      <UploadBox setResponse={setResponse} />

      {response && <AIResponse data={response} />}
    </div>
  );
}
