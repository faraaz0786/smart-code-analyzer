import { estimateComplexity } from '../analyzer/complexityEstimator';

// Lightweight parser approach tracing Java syntax via regex

export function parseJava(code) {
    const lines = code.split('\\n');
    let totalLoops = 0;
    let maxNestingDepth = 0;
    let recursionDetected = false;

    const functions = [];
    let currentFunction = null;
    let nestingLevel = 0;

    // Naive regexes
    // Java methods usually have visibility, return type, name, paren
    const methodRegex = /^(?:public|private|protected|static|final|native|synchronized|abstract|transient|\\s)*[\\w<>\\[\\]]+\\s+([a-zA-Z_]\\w*)\\s*[(]/;
    const loopStartRegex = /\\b(for|while)\\s*[(]|\\bdo\\s*\\{/;
    const callRegex = /([a-zA-Z_]\\w*)\\s*[(]/g;

    let loopNestingStack = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith('//') || line.startsWith('*')) continue;

        // Bracket counting for simple nesting tracker
        if (line.includes('{')) nestingLevel += (line.match(/\\{/g) || []).length;
        if (line.includes('}')) {
            nestingLevel -= (line.match(/\\}/g) || []).length;
            if (loopNestingStack > nestingLevel) { // Exiting a mapped loop boundary
                loopNestingStack = Math.max(0, loopNestingStack - 1);
            }
        }

        const methodMatch = line.match(methodRegex);
        if (methodMatch && !line.includes(';')) { // It's a definition, not a mapped call
            if (currentFunction) {
                currentFunction.complexity = estimateComplexity(currentFunction.nestingDepth, currentFunction.recursion);
                functions.push(currentFunction);
            }
            currentFunction = {
                name: methodMatch[1],
                loops: 0,
                nestingDepth: 0,
                recursion: false
            };
            loopNestingStack = 0;
            continue;
        }

        if (loopStartRegex.test(line)) {
            totalLoops++;
            loopNestingStack++;

            if (loopNestingStack > maxNestingDepth) maxNestingDepth = loopNestingStack;

            if (currentFunction) {
                currentFunction.loops++;
                if (loopNestingStack > currentFunction.nestingDepth) {
                    currentFunction.nestingDepth = loopNestingStack;
                }
            }
        }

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
        language: 'java',
        metrics: {
            cyclomaticComplexity: 0,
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
                explanation: 'Estimated using Java block nesting heuristics.',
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
