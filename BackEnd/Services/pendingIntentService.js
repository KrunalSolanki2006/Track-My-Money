import groq from "../config/groq.js";
import pendingPrompt from "../Utils/pendingPrompt.js";

export const classifyPendingIntent = async (
    pendingQuestion,
    userMessage
) => {

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            temperature: 0,

            response_format:{
                type:"json_object"
            },

            messages:[
                {
                    role:"system",
                    content:pendingPrompt
                },
                {
                    role:"user",
                    content:
`Pending Question:

${pendingQuestion}

User:

${userMessage}`
                }
            ]
        });

    return JSON.parse(
        completion.choices[0].message.content
    );
};