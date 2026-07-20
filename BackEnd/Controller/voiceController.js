

import { processTranscript } from "../services/geminiService.js";

export const processVoice = async (req, res) => {
  try {
    const { transcript } = req.body;

    if (!transcript?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Transcript is required",
      });
    }

    console.log("Transcript:", transcript);

    const result = await processTranscript(transcript);

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Voice processing failed",
    });
  }
};