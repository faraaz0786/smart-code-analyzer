import { estimateComplexity } from '../analyzer/complexityEstimator';

// Very similar to Java parser, utilizing C++ specific structures

export function parseCpp(code) {
    const lines = code.split('\\n');
    let totalLoops = 0;
    let maxNestingDepth = 0;
    let recursionDetected = false;

    const functions = [];
    let currentFunction = null;
    let nestingLevel = 0;

    // Naive regexes for C++
    const methodRegex = /^(?:inline|virtual|static|constexpr|\\s)*[\\w<>\\[\\]\\*\\&:]+\\s+([a-zA-Z_]\\w*)\\s*[(][^{;]*[)]\\s*\\{?/;
    const loopStartRegex = /\\b(for|while)\\s*[(]|\\bdo\\s*\\{/;
    const callRegex = /([a-zA-Z_]\\w*)\\s*[(]/g;

    let loopNestingStack = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith('//') || line.startsWith('#') || line.startsWith('*')) continue;

        if (line.includes('{')) nestingLevel += (line.match(/\\{/g) || []).length;
        if (line.includes('}')) {
            nestingLevel -= (line.match(/\\}/g) || []).length;
            if (loopNestingStack > nestingLevel) {
                loopNestingStack = Math.max(0, loopNestingStack - 1);
            }
        }

        const methodMatch = line.match(methodRegex);
        // Only mark if we are at root or inside a class scope
        if (methodMatch && !line.includes(';')) {
            if (currentFunction) {
                currentFunction.complexity = estimateComplexity(currentFunction.nestingDepth, currentFunction.recursion);
                functions.push(currentFunction);
            }
            // Ignore common C++ keywords that look like function declarations
            if (!['if', 'for', 'while', 'switch'].includes(methodMatch[1])) {
                currentFunction = {
                    name: methodMatch[1],
                    loops: 0,
                    nestingDepth: 0,
                    recursion: false
                };
                loopNestingStack = 0;
            }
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
        language: 'cpp',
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
                explanation: 'Estimated using C++ block nesting heuristics.',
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
