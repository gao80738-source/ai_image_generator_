import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [ratio, setRatio] = useState("1:1");

  const generateImage = async () => {
    setLoading(true);
    setImage("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, ratio }),
      });
      const data = await res.json();
      setImage(data.image || "");
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-4">AI Image Generator</h1>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe your image..."
        className="w-full max-w-lg p-3 rounded-md bg-gray-800 border border-gray-700 mb-3"
      />
      <select
        value={ratio}
        onChange={(e) => setRatio(e.target.value)}
        className="mb-3 p-2 rounded-md bg-gray-800 border border-gray-700"
      >
        <option value="1:1">1:1</option>
        <option value="16:9">16:9</option>
        <option value="9:16">9:16</option>
      </select>
      <button
        onClick={generateImage}
        disabled={loading}
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold"
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      {image && (
        <div className="mt-6">
          <img src={image} alt="Generated" className="rounded-lg shadow-lg" />
        </div>
      )}
    </div>
  );
}