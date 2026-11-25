import axios from "axios";
import { logger } from "src/utils/logger";
const API_KEY = import.meta.env.VITE_API_BASE_URL;


export const getAiAssistantData = async () => {
    const accessToken = localStorage.getItem('jwt_access_token');
    try {
        const response = await axios.get(`${API_KEY}ai_assistent/crud/`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        // logger.log('getAllAIToolsResponse:', response.data);
        return response.data.data;
    } catch (err) {
        // logger.log('getAllAIToolsError:', err);
        return err;
    }
};