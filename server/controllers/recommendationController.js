
import OpenAI from "openai";

const groq = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

export const getRecommendations = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || !prompt.trim()) {
            return res.status(400).json({
                message: "Please enter a movie preference"
            });
        }

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: `You are a movie recommendation assistant.
                    Recommend exactly 5 movies based on the user's preference.
                    Return only a JSON object in this format:
                    {"movies": ["Movie 1", "Movie 2", "Movie 3", "Movie 4", "Movie 5"]}`
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7
        });

        const result = JSON.parse(
            response.choices[0].message.content
        );

        res.status(200).json(result);

    } catch (error) {
        console.error("Groq API Error:", error.message);

        res.status(500).json({
            message: "Failed to get movie recommendations"
        });
    }
};
