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
import { analyzeFunctions } from '../analyzer/functionAnalyzer';

const traverse = traverseModule.default || traverseModule;

export function parseJavaScript(code) {
    try {
        const ast = parse(code, {
            sourceType: 'module',
            plugins: ['jsx', 'typescript'],
            errorRecovery: true
        });

        const linesOfCode = calculateLOC(code);
        const cyclomaticComplexity = calculateComplexity(ast, traverse);
        const globalNestingDepth = calculateNestingDepth(ast, traverse);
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
            nestingDepth: globalNestingDepth,
            functionCount,
            conditionalCount,
            maxFunctionLength,
            maxParameters
        };

        const { issues, suggestions } = generateSuggestions(metrics);
        const { score, scoreRaw, impacts } = calculateScoreAndImpact(metrics);
        const bigO = calculateBigO(ast, traverse);
        const functionsAnalysis = analyzeFunctions(ast, traverse);

        return {
            success: true,
            language: 'javascript',
            metrics: {
                ...metrics,
                issues,
                suggestions,
                score,
                scoreRaw,
                impacts,
                bigO,
                functions: functionsAnalysis
            }
        };
    } catch (error) {
        return {
            success: false,
            error: error.message || 'Failed to parse JavaScript code.'
        };
    }
}
