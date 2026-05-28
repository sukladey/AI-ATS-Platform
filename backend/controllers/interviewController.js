const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
  timeout: 60000,
  maxRetries: 5,
});

exports.generateQuestions = async (
  req,
  res
) => {
  try {
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({
        message: "Role is required",
      });
    }

    const completion =
      await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `Generate 10 interview questions for ${role}`,
          },
        ],

        model: "llama-3.3-70b-versatile",

        temperature: 0.7,

        max_tokens: 1024,
      });

    res.status(200).json({
      questions:
        completion.choices[0].message.content,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message:
        "Groq API connection failed",
      error: error.message,
    });
  }
};