import { useEffect, useState } from "react";
import API from "./api";

function App() {

    const [questions, setQuestions] = useState([]);

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [messages, setMessages] = useState([]);

    const [input, setInput] = useState("");

    const [answers, setAnswers] = useState({});

    const [result, setResult] = useState(null);

    useEffect(() => {

        fetchQuestions();

    }, []);


    const fetchQuestions = async () => {

        const response = await API.get(
            "/chat/questions"
        );

        setQuestions(response.data);

        setMessages([
            {
                sender: "bot",
                text: response.data[0].question
            }
        ]);
    };

    const handleSend = async () => {

        if (!input.trim()) return;

        const userMessage = {
            sender: "user",
            text: input
        };

        setMessages(prev => [
            ...prev,
            userMessage
        ]);

        const key =
            questions[currentQuestion].key;

        const finalAnswers = {
            ...answers,
            [key]: Number(input)
        };

        setAnswers(finalAnswers);

        setInput("");

        if (
            currentQuestion <
            questions.length - 1
        ) {

            const next =
                questions[currentQuestion + 1];

            setTimeout(() => {

                setMessages(prev => [
                    ...prev,
                    {
                        sender: "bot",
                        text: next.question
                    }
                ]);

            }, 700);

            setCurrentQuestion(
                currentQuestion + 1
            );

        }

        else {

            try {

                const response = await API.post(
                    "/predict",
                    finalAnswers
                );

                setResult(response.data);

                setTimeout(() => {

                    setMessages(prev => [
                        ...prev,
                        {
                            sender: "bot",
                            text:
                                `Based on your medical data, you are classified as ${response.data.prediction} with ${response.data.confidence}% confidence.`
                        }
                    ]);

                }, 1000);

            } catch (error) {

                console.log(error);

                alert("Prediction failed");
            }
        }
    };

    const handleChoice = async (option) => {

        const userMessage = {
            sender: "user",
            text: option.label
        };

        setMessages(prev => [
            ...prev,
            userMessage
        ]);

        const key =
            questions[currentQuestion].key;

        const finalAnswers = {
            ...answers,
            [key]: option.value
        };

        setAnswers(finalAnswers);

        if (
            currentQuestion <
            questions.length - 1
        ) {

            const next =
                questions[currentQuestion + 1];

            setTimeout(() => {

                setMessages(prev => [
                    ...prev,
                    {
                        sender: "bot",
                        text: next.question
                    }
                ]);

            }, 700);

            setCurrentQuestion(
                currentQuestion + 1
            );

        }

        else {

            try {

                const response = await API.post(
                    "/predict",
                    finalAnswers
                );

                setResult(response.data);

                setTimeout(() => {

                    setMessages(prev => [
                        ...prev,
                        {
                            sender: "bot",
                            text:
                                `Based on your medical data, you are classified as ${response.data.prediction} with ${response.data.confidence}% confidence.`
                        }
                    ]);

                }, 1000);

            } catch (error) {

                console.log(error);

                alert("Prediction failed");
            }
        }
    };


    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white flex flex-col items-center px-4 py-8">

            {/* HEADER */}

            <div className="text-center mb-8">

                <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">

                    MediAI Assistant

                </h1>

                <p className="text-slate-400 mt-3 text-lg">

                    AI-Powered Heart Disease Prediction Chatbot

                </p>

            </div>


            {/* CHAT BOX */}

            <div className="w-full max-w-4xl h-[600px] bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-6 overflow-y-auto">

                {messages.map((msg, index) => (

                    <div
                        key={index}
                        className={`flex mb-5 ${
                            msg.sender === "user"
                                ? "justify-end"
                                : "justify-start"
                        }`}
                    >

                        <div
                            className={`max-w-[75%] px-5 py-4 rounded-3xl shadow-lg ${
                                msg.sender === "user"
                                    ? "bg-blue-600 rounded-br-md"
                                    : "bg-slate-800 rounded-bl-md"
                            }`}
                        >

                            {msg.sender === "bot" && (
                                <div className="text-cyan-400 font-semibold mb-1">
                                    🤖 MediAI
                                </div>
                            )}

                            {msg.text}

                        </div>

                    </div>
                ))}

            </div>


            {/* INPUT SECTION */}

            {!result && questions.length > 0 && (

                <div className="w-full max-w-4xl mt-6">

                    {/* CHOICE BUTTONS */}

                    {questions[currentQuestion]?.type === "choice" ? (

                        <div className="flex flex-wrap gap-4 justify-center">

                            {questions[currentQuestion]?.options.map(
                                (option, index) => (

                                    <button
                                        key={index}

                                        onClick={() =>
                                            handleChoice(option)
                                        }

                                        className="bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 shadow-lg"
                                    >

                                        {option.label}

                                    </button>
                                )
                            )}

                        </div>

                    ) : (

                        /* NUMBER INPUT */

                        <div className="flex gap-3">

                            <input
                                type="number"

                                value={input}

                                onChange={(e) =>
                                    setInput(e.target.value)
                                }

                                placeholder="Type your answer..."

                                className="flex-1 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-5 py-4 outline-none text-white"
                            />

                            <button
                                onClick={handleSend}

                                className="bg-gradient-to-r from-cyan-500 to-blue-600 px-8 rounded-2xl font-semibold"
                            >

                                Send

                            </button>

                        </div>
                    )}

                </div>
            )}


            {/* RESULT CARD */}

            {result && (

                <div className="mt-8 w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-center shadow-2xl">

                    <h2 className="text-3xl font-bold mb-5">

                        Medical Prediction Result

                    </h2>

                    <div className={`text-6xl font-bold mb-5 ${
                        result.prediction === "High Risk"
                            ? "text-red-400"
                            : "text-green-400"
                    }`}>

                        {result.prediction}

                    </div>

                    <p className="text-2xl text-slate-300 mb-4">

                        Confidence Score:
                        {" "}
                        {result.confidence}%

                    </p>


                    {/* CONFIDENCE BAR */}

                    <div className="w-full bg-slate-700 rounded-full h-5 mt-6">

                        <div
                            className={`h-5 rounded-full ${
                                result.prediction === "High Risk"
                                    ? "bg-red-500"
                                    : "bg-green-500"
                            }`}
                            style={{
                                width: `${result.confidence}%`
                            }}
                        />

                    </div>


                    {/* RECOMMENDATIONS */}

                    <div className="mt-8 text-left">

                        <h3 className="text-2xl font-bold mb-4">

                            Medical Recommendations

                        </h3>

                        <ul className="space-y-3">

                            {result.recommendations.map(
                                (item, index) => (

                                    <li
                                        key={index}

                                        className="bg-slate-800 p-4 rounded-xl"
                                    >

                                        ✅ {item}

                                    </li>
                                )
                            )}

                        </ul>

                    </div>

                </div>
            )}

        </div>
    );
}

export default App;