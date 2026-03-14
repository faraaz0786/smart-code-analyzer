'use client';

import React from 'react';
import Editor from '@monaco-editor/react';

export default function CodeEditor({ code, setCode, patterns = [], language = 'javascript' }) {
    const editorRef = React.useRef(null);
    const monacoRef = React.useRef(null);
    const decorationsRef = React.useRef([]);

    React.useEffect(() => {
        if (!editorRef.current || !monacoRef.current) return;

        const newDecorations = patterns.map(pattern => {
            let className = '';
            let hoverMessage = '';

            if (pattern.type === 'recursion') {
                className = 'highlight-recursion';
                hoverMessage = `Recursion detected in function: ${pattern.functionName}()`;
            } else if (pattern.type === 'nested_loop') {
                className = 'highlight-nested-loop';
                hoverMessage = 'Nested loop detected';
            } else {
                className = 'highlight-loop';
                hoverMessage = 'Loop detected';
            }

            return {
                range: new monacoRef.current.Range(pattern.startLine, 1, pattern.endLine, 1),
                options: {
                    isWholeLine: true,
                    className: className,
                    hoverMessage: { value: hoverMessage }
                }
            };
        });

        decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, newDecorations);
    }, [patterns, code]);

    const handleEditorDidMount = (editor, monaco) => {
        editorRef.current = editor;
        monacoRef.current = monaco;
    };

    return (
        <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#1e1e1e]">
            <div className="bg-[#2d2d2d] px-4 py-2 flex items-center justify-between border-b border-white/5">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <span className="text-xs text-gray-400 font-medium font-mono uppercase tracking-wider">{language} Source</span>
            </div>
            <Editor
                height="calc(100% - 40px)"
                language={language === 'c++' ? 'cpp' : language}
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || '')}
                onMount={handleEditorDidMount}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    padding: { top: 16, bottom: 16 },
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    cursorSmoothCaretAnimation: "on",
                    formatOnPaste: true,
                }}
            />
        </div>
    );
}
