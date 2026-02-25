import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AIAsk } from "../slice";

const AI = () => {

    const dispatch = useDispatch();

    const [askai, setaskai] = useState({
        question: [],   
        answer: []     
    });

    const [input, setInput] = useState("");

    const handleAI = (e) => {
        setInput(e.target.value);
    };

    const answerAi = async () => {

        if (!input.trim()) return;

        const userQuestion = input;

        const AIAction = await dispatch(AIAsk(userQuestion));

        if (AIAsk.fulfilled.match(AIAction)) {

            const res = AIAction.payload;

            if (!res || !res.answer) return;

            setaskai(prev => ({
                question: [...prev.question, userQuestion],
                answer: [...prev.answer, res.answer]
            }));

            setInput(""); 
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center">

            <div className="w-[900px] rounded-2xl flex flex-col">

                {/* 🔹 Top Section */}
                <div className="p-6 shadow-md bg-white sticky top-0 z-10 rounded-2xl">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        AI Powered
                    </h2>

                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Ask something..."
                            className="flex-1 h-[45px] border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            value={input}
                            onChange={handleAI}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") answerAi();
                            }}
                        />

                        <button
                            className="h-[45px] px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
                            onClick={answerAi}
                        >
                            Search
                        </button>
                    </div>
                </div>

                {/* 🔹 Chat Section */}
                <div className="p-6 mt-5 overflow-y-auto h-[500px] space-y-4">

                    {
                        askai.question.map((q, i) => (
                            <div key={i} className="space-y-2">

                                {/* User Message */}
                                <div className="flex justify-end">
                                    <div className="bg-blue-500 text-white px-4 py-2 rounded-lg max-w-[70%]">
                                        {q}
                                    </div>
                                </div>

                                {/* AI Message */}
                                {
                                    askai.answer[i] && (
                                        <div className="flex justify-start">
                                            <div className="bg-gray-200 text-black px-4 py-2 rounded-lg max-w-[70%]">
                                                {askai.answer[i]}
                                            </div>
                                        </div>
                                    )
                                }

                            </div>
                        ))
                    }

                </div>
            </div>
        </div>
    );
};

export default AI;