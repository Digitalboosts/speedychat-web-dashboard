const { default: axios } = require("axios");
const { logger } = require("src/utils/logger");

const endpoints='endpoints';
const fetchAiAssistantApi = async (dispatch, payload) => {
    try {
        const response = await axios.post(
            `http://${process.env.REACT_APP_API_URL}/expedichat/v0/${endpoints.aiAssistant.fetchAiAssistant}`,
            payload,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        return response;
    }
    catch (error) {
        // logger.error('Error during fetch ai assistant:', error);
        throw error;
    }
}
