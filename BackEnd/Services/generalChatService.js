import groq from "../config/groq.js";
import generalChatPrompt from "../Utils/generalChatPrompt.js";

export const generateGeneralResponse = async (message) => {

    const completion = await groq.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        temperature: 0.7,

        messages: [

            {
                role: "system",
                content: generalChatPrompt,
            },

            {
                role: "user",
                content: message,
            }

        ]

    });

    return completion.choices[0].message.content;

};