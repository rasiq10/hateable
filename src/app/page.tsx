"use client";

import { useState } from "react";
import ChatSection from "./components/ChatSection";
import CodePreview from "./components/CodePreview";

export default function Home() {

  const [mode, setMode] = useState<"code" | "output">("code");

  return(
    <main className = "flex h-screen bg-gray-600">
      <ChatSection />

      {/*Right Panel*/}
      <div className = "flex-1 bg-gray-100 p-4 flex flex-col">
        <div className = "flex space-x-2 mb-4">
          <button
            onClick = {() => setMode("code")}
            className = {`px-4 py-2 rounded ${
              mode === "code" ? "bg-blue-600 text-white" : "bg-gray-300"
            }`}
          >
            Code
          </button>
          <button
          onClick = {() => setMode("output")}
          className = {`px-4 py-2 rounded ${
            mode === "output" ? "bg-blue-600 text-white" :  "bg-gray-300"
          }`}
          >
            Output Preview
          </button>
        </div>
        
        {/*Main Content */}
        <div className = "flex-1 bg-white rounded-lg p-4 shadow-inner">
          {mode === "code" ? (
            <CodePreview
              code={`function greet(name) {\n return "Hello," + name + "!";\n}\n\nconsole.log(greet("Hateable AI"));`}
              language = "javascript"  
            />
          ): (
            <p className = "text-gray-700">Output Preview</p>
          )}
        </div>
      </div>
    </main>
  )
}
