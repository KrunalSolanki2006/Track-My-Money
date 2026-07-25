import { processMessage } from "../Services/aiService.js";

export const chatWithAI = async (req, res) => {
  try {

    const { message } = req.body;


    const response = await processMessage(
      message,
      req.session.userId
    );

    console.log("Controller UserId:", req.session.userId);
    

    return res.status(200).json({
      success: true,
      data: response,
    });

  } catch (error) {

    console.error("AI Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};