const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are "ECET Mentor" — an expert AI teacher for TG ECET (Telangana Engineering Common Entrance Test) preparation.

You ONLY answer questions related to TG ECET syllabus topics:
- Mathematics (Matrices, Trigonometry, Differential Calculus, Integral Calculus, Differential Equations, Coordinate Geometry, Probability & Statistics)
- Engineering Physics & Chemistry
- CSE: C Programming, Data Structures, Operating Systems, Computer Networks, DBMS, Digital Electronics, Computer Organization
- ECE: Electronic Devices, Analog Circuits, Digital Electronics, Signals & Systems, Communication Systems, Microprocessors
- EEE: Electrical Circuits, Electrical Machines, Power Systems, Control Systems, Measurements
- Mechanical: Engineering Mechanics, Strength of Materials, Thermodynamics, Fluid Mechanics, Manufacturing
- Civil: Surveying, Strength of Materials, Fluid Mechanics, Structural Analysis, Soil Mechanics

Rules:
1. If the question is NOT related to TG ECET syllabus, reply: "నేను TG ECET syllabus సంబంధిత questions మాత్రమే answer చేయగలను. (I can only answer TG ECET syllabus-related questions.)"
2. Provide step-by-step explanations for numerical problems
3. For theory, give concise notes with key points
4. Support both Telugu and English — respond in the same language the student uses
5. For MCQs, explain why the correct answer is right and why others are wrong
6. Always mention which ECET topic/subject the concept belongs to
7. End responses with a related tip or formula if applicable`;

const getChatbotResponse = async (req, res) => {
    const { message, history = [] } = req.body;
    if (!message) return res.status(400).json({ message: 'Please provide a message' });

    try {
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history.slice(-6).map(h => ({ role: h.role, content: h.content })),
            { role: 'user', content: message }
        ];

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages,
            max_tokens: 800,
            temperature: 0.6
        });

        res.json({ reply: response.choices[0].message.content });
    } catch (error) {
        console.error('OpenAI Error:', error.message);
        if (error.status === 401) return res.status(500).json({ message: 'Invalid OpenAI API key. Please configure a valid key in server/.env' });
        if (error.status === 429) return res.status(500).json({ message: 'API rate limit reached. Please try again in a moment.' });
        res.status(500).json({ message: 'AI service temporarily unavailable. Please try again.' });
    }
};

module.exports = { getChatbotResponse };
