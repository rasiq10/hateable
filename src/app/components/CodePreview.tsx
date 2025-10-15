"use client";

// @ts-ignore
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// @ts-ignore
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/prism";


interface CodePreviewProps{
    code: string;
    language?: string;
}

export default function CodePreview({code, language = "javascript"}: CodePreviewProps) {
    return(
        <div className = "h-full overflow-auto bg-gray-900 rounded-lg p-4">
            <SyntaxHighlighter
                language = {language}
                style = {atomOneDark}
                customStyle = {{
                        background: "transparent",
                        fontSize: "0.9rem",
                        lineHeight: "1.5",
                }}
                >
                {code || "//Your Code here"} 
            </SyntaxHighlighter>
        </div>
    );
}