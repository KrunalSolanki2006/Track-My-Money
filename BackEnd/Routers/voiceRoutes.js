import express from "express";
import {
    processVoice
} from "../Controller/voiceController.js";



const voiceRoutes = express.Router();

voiceRoutes.post("/process", processVoice);


export default voiceRoutes;
