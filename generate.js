export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt, ratio } = req.body;
  try {
    // Example with Dummy Image API (Replace with Stable Diffusion or OpenAI)
    const imageUrl = `https://dummyimage.com/600x400/000/fff&text=${encodeURIComponent(
      prompt
    )}`;

    res.status(200).json({ image: imageUrl });
  } catch (err) {
    res.status(500).json({ error: "Image generation failed" });
  }
}