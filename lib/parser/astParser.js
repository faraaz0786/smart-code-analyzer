import { parse } from '@babel/parser';
import traverseModule from '@babel/traverse';

import { calculateComplexity } from '../analyzer/complexity';
import { calculateLOC } from '../analyzer/loc';
import { calculateNestingDepth } from '../analyzer/nesting';
import { calculateFunctions } from '../analyzer/functions';
import { calculateConditions } from '../analyzer/conditions';
import { generateSuggestions } from '../suggestions/rules';
import { calculateScoreAndImpact } from '../analyzer/score';
import { calculateBigO } from '../analyzer/bigO';

// @babel/traverse is an ES module with a default export, but inside Node runtime 
// the shape can be tricky. This ensures we get the actual traverse function.
const traverse = traverseModule.default || traverseModule;

export function analyzeCode(code) {
    try {
        const ast = parse(code, {
            sourceType: 'module',
            plugins: [
                'jsx',
                'typescript', // Even though it's JS only, allowing TS parsing makes it more robust for edge cases
            ],
            errorRecovery: true // tries to parse even with syntax errors
        });

        const linesOfCode = calculateLOC(code);
        const cyclomaticComplexity = calculateComplexity(ast, traverse);
        const nestingDepth = calculateNestingDepth(ast, traverse);
        const functionCount = calculateFunctions(ast, traverse);
        const conditionalCount = calculateConditions(ast, traverse);

        let maxFunctionLength = 0;
        let maxParameters = 0;

        traverse(ast, {
            enter(path) {
                if (
                    path.isFunctionDeclaration() ||
                    path.isFunctionExpression() ||
                    path.isArrowFunctionExpression() ||
                    path.isObjectMethod() ||
                    path.isClassMethod()
                ) {
                    const paramsCount = path.node.params ? path.node.params.length : 0;
                    if (paramsCount > maxParameters) maxParameters = paramsCount;

                    if (path.node.loc) {
                        const length = path.node.loc.end.line - path.node.loc.start.line + 1;
                        if (length > maxFunctionLength) maxFunctionLength = length;
                    }
                }
            }
        });

        const metrics = {
            cyclomaticComplexity,
            linesOfCode,
            nestingDepth,
            functionCount,
            conditionalCount,
            maxFunctionLength,
            maxParameters
        };

        const { issues, suggestions } = generateSuggestions(metrics);
        const { score, scoreRaw, impacts } = calculateScoreAndImpact(metrics);
        const bigO = calculateBigO(ast, traverse);

        return {
            success: true,
            metrics: {
                ...metrics,
                issues,
                suggestions,
                score,
                scoreRaw,
                impacts,
                bigO
            }
        };
    } catch (error) {
        return {
            success: false,
            error: error.message || 'Failed to parse code.'
        };
    }
}
