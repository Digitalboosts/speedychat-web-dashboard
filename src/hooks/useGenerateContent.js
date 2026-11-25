import { useState, useEffect, useRef } from 'react';
import { logger } from 'src/utils/logger';

const wsUrl = import.meta.env.VITE_WEBSOCKET_API;

const useGenerateContent = () => {
    const [generatedContent, setGeneratedContent] = useState('');
    const [loading, setLoading] = useState(false);
    const socketRef = useRef(null);
    const contentRef = useRef(null); // Attach this to your scrolling container
    const messageQueue = useRef([]);
    const processingRef = useRef(false);

    useEffect(() => {
        socketRef.current = new WebSocket(wsUrl);
        socketRef.current.onopen = () => {
            // logger.log('WebSocket Connected');
        };

        socketRef.current.onmessage = (event) => {
            const word = event.data;
            if (word !== 'end_of_response') {
                messageQueue.current.push(word);
                processQueue();
            } else {
                setLoading(false);
            }
        };

        socketRef.current.onerror = (error) => {
            // logger.error('WebSocket Error:', error);
            setLoading(false);
        };

        socketRef.current.onclose = () => {
            // logger.log('WebSocket Disconnected');
        };

        return () => {
            if (socketRef.current) {
                socketRef.current.close();
            }
        };
    }, []);

    const processQueue = () => {
        if (processingRef.current) return;
        processingRef.current = true;

        const processNextWord = () => {
            if (messageQueue.current.length > 0) {
                const word = messageQueue.current.shift();
                setGeneratedContent((prev) => prev + word);
                
                scrollToBottom(); // Scroll immediately after updating content
                
                setTimeout(processNextWord, 100);
            } else {
                processingRef.current = false;
            }
        };

        processNextWord();
    };

    const generateContent = (content) => {
        if (!content) return;
        setGeneratedContent('');
        setLoading(true);
        messageQueue.current = [];

        if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
            socketRef.current.send(JSON.stringify({ message: content }));
        } else {
            // logger.error('WebSocket is not connected.');
            setLoading(false);
        }
    };

    // **Updated scroll function**
    const scrollToBottom = () => {
        if (contentRef.current) {
            requestAnimationFrame(() => {
                contentRef.current.scrollTop = contentRef.current.scrollHeight;
            });
        }
    };

    // **Ensure smooth scrolling when `generatedContent` updates**
    useEffect(() => {
        scrollToBottom();
    }, [generatedContent]);

    return { generatedContent, generateContent, loading, contentRef };
};

export default useGenerateContent;
