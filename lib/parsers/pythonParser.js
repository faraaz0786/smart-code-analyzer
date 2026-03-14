import { estimateComplexity } from '../analyzer/complexityEstimator';

// Lightweight parser approach tracing Python specific structures via regex

export function parsePython(code) {
    const lines = code.split('\\n');
    let totalLoops = 0;
    let maxNestingDepth = 0;
    let recursionDetected = false;

    const functions = [];
    let currentFunction = null;
    let currentIndent = 0;

    // Naive regexes for metrics
    const functionRegex = /^\\s*def\\s+([a-zA-Z_]\\w*)\\s*[(]/;
    const loopRegex = /^\\s*(for|while)\\s+/;
    const callRegex = /([a-zA-Z_]\\w*)\\s*[(]/g;

    let indentStack = []; // stores indents to track nesting

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.trim() === '' || line.trim().startsWith('#')) continue;

        // Count leading spaces as indent size
        const indentMatch = line.match(/^(\\s*)/);
        const indentSize = indentMatch ? indentMatch[1].length : 0;

        // If indent shrank, pop stack
        while (indentStack.length > 0 && indentStack[indentStack.length - 1] >= indentSize) {
            indentStack.pop();
        }

        // Detect Functions
        const funcMatch = line.match(functionRegex);
        if (funcMatch) {
            if (currentFunction) {
                currentFunction.complexity = estimateComplexity(currentFunction.nestingDepth, currentFunction.recursion);
                functions.push(currentFunction);
            }
            currentFunction = {
                name: funcMatch[1],
                loops: 0,
                nestingDepth: 0,
                recursion: false
            };
            indentStack = []; // Reset context
            continue;
        }

        // Detect Loops
        if (loopRegex.test(line)) {
            totalLoops++;
            indentStack.push(indentSize);

            let depth = indentStack.length;
            if (depth > maxNestingDepth) maxNestingDepth = depth;

            if (currentFunction) {
                currentFunction.loops++;
                if (depth > currentFunction.nestingDepth) {
                    currentFunction.nestingDepth = depth;
                }
            }
            continue;
        }

        // Detect Recursion (basic string match)
        if (currentFunction) {
            let match;
            while ((match = callRegex.exec(line)) !== null) {
                if (match[1] === currentFunction.name) {
                    currentFunction.recursion = true;
                    recursionDetected = true;
                }
            }
        }
    }

    if (currentFunction) {
        currentFunction.complexity = estimateComplexity(currentFunction.nestingDepth, currentFunction.recursion);
        functions.push(currentFunction);
    }

    let globalComplexity = estimateComplexity(maxNestingDepth, recursionDetected);

    return {
        success: true,
        language: 'python',
        metrics: {
            cyclomaticComplexity: 0, // Fallback for lightweight parser
            linesOfCode: lines.length,
            nestingDepth: maxNestingDepth,
            functionCount: functions.length,
            conditionalCount: 0,
            issues: [],
            suggestions: [],
            score: 0,
            scoreRaw: 0,
            impacts: [],
            bigO: {
                complexity: globalComplexity,
                explanation: 'Estimated using regex pattern matching.',
                loopCount: totalLoops,
                nestingDepth: maxNestingDepth,
                recursionDetected,
                patterns: [],
                loopTree: []
            },
            functions
        }
    };
}
