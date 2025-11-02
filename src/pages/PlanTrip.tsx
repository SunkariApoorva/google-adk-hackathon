import { useState, useEffect, useRef } from "react";
import "./PlanTrip.css";

const USER_ID = "user123";
const SESSION_ID = "session001";

export default function PlanTrip() {
    const [messages, setMessages] = useState([
        {
            role: "agent",
            text:
                "I can help you plan your trip!\n\n"
        },
    ]);

    const [input, setInput] = useState("");

    // ✅ itinerary is now a flexible dictionary,
    // so backend can send ANY fields and UI updates automatically.
    const [itinerary, setItinerary] = useState<Record<string, any>>({});

    const [loading, setLoading] = useState(false);
    const [isItineraryOpen, setIsItineraryOpen] = useState(false);

    const chatRef = useRef<HTMLDivElement>(null);
    const sessionCreated = useRef(false);

    // ✅ Auto-scroll chat
    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messages]);

    // ✅ Format keys: outbound_flight → Outbound Flight
    const formatKey = (key: string) => {
        return key
            .replace(/_/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    };

    const handleSend = async () => {
        if (!input.trim()) return;
        const userQuery = input;
        setInput("");

        setMessages((prev) => [...prev, { role: "user", text: userQuery }]);
        setLoading(true);

        // ✅ Initialize session once
        if (!sessionCreated.current) {
            await fetch(
                `http://localhost:8000/apps/travel_concierge/users/${USER_ID}/sessions/${SESSION_ID}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ state: {} }),
                }
            );
            sessionCreated.current = true;
        }

        setMessages((prev) => [...prev, { role: "agent", text: "" }]);
        // ✅ Run API call
        const response = await fetch("http://localhost:8000/run_sse", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                app_name: "travel_concierge",
                user_id: USER_ID,
                session_id: SESSION_ID,
                new_message: {
                    role: "user",
                    parts: [{ text: userQuery }],
                },
            }),
        });
        
        // Stream the response
        const reader = response?.body?.getReader();
        if (!reader) return;
        const decoder = new TextDecoder();
        let agentReply = "";
        while (true) {
  const { value, done } = await reader.read();
  if (done) break;

  const chunk = decoder.decode(value, { stream: true });
  const lines = chunk.split("\n");

  for (const line of lines) {
    if (!line.startsWith("data:")) continue;

    const jsonStr = line.replace("data:", "").trim();
    if (!jsonStr || jsonStr === "[DONE]") continue;

    const event = JSON.parse(jsonStr);

    // ✅ Extract text from content.parts[].text
    if (event.content?.parts?.length) {
      for (const part of event.content.parts) {
        if (part.text) {
          agentReply += part.text;

          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1].text = agentReply;
            return updated;
          });
        }
      }
    }

    // ✅ If itinerary is present (ADK tool output)
    if (event.itinerary) {
      setItinerary((prev) => ({ ...prev, ...event.itinerary }));
      setIsItineraryOpen(true);
    }
  }
}

        
        setLoading(false);
    };

    return (
        <div className="plan-trip-container">

            {/* ✅ LEFT: CHAT */}
            <div className={`chat-section ${isItineraryOpen ? "shrink" : ""}`}>

                <div className="chat-window" ref={chatRef}>
                    {messages.map((msg, i) => (
                        <div key={i} className={`chat-msg ${msg.role}`}>
                            {msg.text}
                        </div>
                    ))}

                    {loading && (
                        <div className="chat-msg agent typing">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    )}
                </div>

                <div className="chat-input-bar">
                    <input
                        type="text"
                        placeholder="Type your message…"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <button onClick={handleSend}>Send</button>
                </div>
            </div>

            {/* ✅ RIGHT: Collapsible Itinerary */}
            <div className={`itinerary-wrapper ${isItineraryOpen ? "open" : ""}`} >

                <button
                    className="toggle-btn"
                    style={{backgroundColor:"white"}}
                    onClick={() => setIsItineraryOpen((prev) => !prev)}
                >
                    {isItineraryOpen ? "➤" : "◀"}
                </button>

                <div className="itinerary-section" style={{display: isItineraryOpen ? 'block':'none'}}>
                    <h3>📌 Trip Summary</h3>

                    {/* ✅ REAL MAGIC: List dynamic keys */}
                    {Object.keys(itinerary).length === 0 ? (
                        <p style={{ opacity: 0.6 }}>No details yet…</p>
                    ) : (
                        Object.entries(itinerary).map(([key, value]) => (
                            <div key={key} className="itinerary-item">
                                <span>{formatKey(key)}:</span> {String(value)}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}


const MessageBubble = ({ role, text }: any) => {
  const isUser = role === "user";

  return (
    <div
      className={`flex w-full my-2 ${
        isUser ? "justify-end " : "justify-start"
      }`}
    >
      <div
        className={
          isUser
            ? "max-w-xs bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-none shadow-sm"
            : "max-w-md bg-gray-100 text-gray-900 px-4 py-3 rounded-2xl rounded-bl-none shadow-md border border-gray-200"
        }
      >
        <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
          {text}
        </div>
      </div>
    </div>
  );
};
