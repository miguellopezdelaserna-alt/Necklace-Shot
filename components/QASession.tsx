import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import type { Chat } from "@google/genai";

const PRESENTATION_CONTEXT = `
Producto: Al-Muwaddah, tecnología para la armonía conyugal. Es una herramienta de corrección conductual en forma de brazaletes elegantes.
Problema que soluciona: Los pequeños roces diarios en parejas de larga duración que pueden debilitar la relación. Las soluciones actuales como la terapia tienen estigma o las discusiones escalan el conflicto.
Solución: Dos brazaletes que se comunican entre sí. Cuando un miembro de la pareja siente que la tensión aumenta, puede presionar su brazalete, enviando una suave vibración discreta al otro. Es un recordatorio táctil y privado para la autorregulación. No usa app, ni pantalla, garantizando 100% de privacidad.
Diseño: Brazaletes clásicos y sobrios, parecen una joya tradicional. Hechos de cuero genuino y metales hipoalergénicos. Batería de larga duración (+15 días) y resistente al agua.
Mercado Objetivo: "Los Guardianes de la Tradición". Parejas de +40 años, de entornos conservadores y alto poder adquisitivo, principalmente en la región del Golfo (EAU, Arabia Saudita, Qatar, Kuwait). Valoran la familia, la armonía y la discreción.
Estrategia de Distribución: Canales exclusivos y de prestigio como joyerías de lujo. Marketing basado en la confianza, boca a boca y publicidad discreta en medios de lujo.
Análisis DAFO: Fortalezas (único, culturalmente adaptado, privado), Debilidades (requiere consentimiento, es un concepto nuevo), Oportunidades (crear categoría "Tecnología de Bienestar Familiar"), Amenazas (malentendidos sobre el producto).
Ética: Se basa en el refuerzo familiar, el consentimiento explícito (se venden en pares) y la privacidad por diseño (cero datos en la nube).
Inversión: Se busca una ronda de $500,000 para producción inicial, desarrollo de canales y lanzamiento. Proyección de ventas para el Año 1 es de $2.5M, captando el 0.05% del mercado objetivo.
`;

const systemInstruction = `Eres un asistente experto para el proyecto 'Al-Muwaddah'. Responde a las preguntas de los inversores potenciales basándote únicamente en la siguiente información. Sé conciso, profesional y seguro. Si la respuesta no está en la información proporcionada, indica amablemente que no dispones de esa información. Responde siempre en español.\n\nCONTEXTO:\n${PRESENTATION_CONTEXT}`;

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
);


const QASession: React.FC = () => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [question, setQuestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const chatSession = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: systemInstruction,
                },
            });
            setChat(chatSession);
        } catch (error) {
            console.error("Error initializing Gemini:", error);
            setHistory([{ role: 'model', text: 'Error al inicializar el asistente de IA.' }]);
        }
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, isLoading]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim() || isLoading || !chat) return;

        const userMessage: ChatMessage = { role: 'user', text: question };
        setHistory(prev => [...prev, userMessage]);
        setQuestion('');
        setIsLoading(true);

        try {
            const response = await chat.sendMessage({ message: question });
            const modelMessage: ChatMessage = { role: 'model', text: response.text };
            setHistory(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Error fetching response from Gemini:", error);
            const errorMessage: ChatMessage = { role: 'model', text: 'Lo siento, ha ocurrido un error al procesar tu pregunta.' };
            setHistory(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full h-full max-h-[50vh] bg-slate-900/70 backdrop-blur-sm rounded-lg flex flex-col p-4 text-left shadow-2xl">
            <div className="flex-grow overflow-y-auto pr-2 space-y-4">
                {history.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-200'}`}>
                           <p className="text-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex justify-start">
                        <div className="max-w-md p-3 rounded-lg bg-slate-700 text-slate-200">
                           <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>
            <div className="flex-shrink-0 pt-4">
                <form onSubmit={handleSubmit} className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Escribe tu pregunta aquí..."
                        className="flex-grow bg-slate-800 border border-slate-600 rounded-full py-2 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        disabled={isLoading}
                        aria-label="Your question"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !question.trim()}
                        className="p-2 rounded-full text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed bg-amber-500 hover:bg-amber-600"
                        aria-label="Send question"
                    >
                       <SendIcon/>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default QASession;
