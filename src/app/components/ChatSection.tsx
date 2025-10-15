"use client";

import {useState, useRef} from 'react';

export default function ChatSection(){  

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null);


  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value)

    //auto-expand
    if(textareaRef.current){
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  };

  
  const handleSend = async () => {

    if(!message.trim()) return; //ignore empty messages

    setMessages([...messages,message]); //add new message to the array
    setMessage(""); //clear input

    if(textareaRef.current){
      textareaRef.current.style.height = "auto"; //reset height after clearing
    }
      
    scrollToBottom();
  
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    console.log(res)
    const data = await res.json();
    if (data.reply) {
      setMessages((prev) => [...prev, data.reply]);
      scrollToBottom();
    }
  } catch (error) {
    console.error("Error:", error);
    setMessages((prev) => [...prev, "Error: Could not reach LLM"]);
  }
};

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
  };

  return(
        <div className = "w-1/3 bg-gray-900 text-white p-4 flex flex-col">
            <h2 className = "text-xl font-bold mb-4">Chat</h2>
            {/* Chat UI*/}

            {/*Messages Area*/}
            <div className = "flex-1 overflow-y-auto mb-4 bg-gray-800 rounded-lg p-2">
            {messages.length === 0 ? (
                <p className = "text-sm text-gray-400"> No Messages yet...</p>
            ) : (
                messages.map((msg, index) => (
                <p key = {index} className = "mb-1">
                    {msg}
                </p>
                ))
            )}

            <div ref = {messagesEndRef} />
            </div>
            
            {/*Input + Send Button */}
            <div className="flex border border-gray-500 rounded-lg overflow-y-auto">
            <textarea
                ref={textareaRef}
                value = {message}
                onChange= {handleChange}
                onKeyDown = {(e) => {
                if(e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                }
                }}
                placeholder="What would you like to build today"
                className="flex-1 p-2 text-black resize:none focus:outline-none"
                rows = {1}
            />
            <button 
                onClick = {handleSend}
                className="bg-blue-600 hover:bg-blue-700 px-4 text-white font-semibold"
            >
                Send
            </button>
            </div>
       </div>
    );
  }
