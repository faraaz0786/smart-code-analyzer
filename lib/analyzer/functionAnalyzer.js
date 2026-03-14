import { estimateComplexity } from './complexityEstimator';

export function analyzeFunctions(ast, traverse) {
    const functionsAnalysis = [];

    traverse(ast, {
        enter(path) {
            if (
                path.isFunctionDeclaration() ||
                path.isFunctionExpression() ||
                path.isArrowFunctionExpression() ||
                path.isObjectMethod() ||
                path.isClassMethod()
            ) {
                let name = 'anonymous';
                if (path.node.id && path.node.id.name) {
                    name = path.node.id.name;
                } else if (path.parent.type === 'VariableDeclarator' && path.parent.id.name) {
                    name = path.parent.id.name;
                } else if (path.node.key && path.node.key.name) {
                    name = path.node.key.name;
                }

                let loopCount = 0;
                let maxNestingDepth = 0;
                let recursionDetected = false;

                path.traverse({
                    CallExpression(callPath) {
                        if (callPath.node.callee && callPath.node.callee.name === name) {
                            recursionDetected = true;
                        }
                    },
                    enter(childPath) {
                        if (
                            childPath.isForStatement() ||
                            childPath.isWhileStatement() ||
                            childPath.isDoWhileStatement() ||
                            childPath.isForInStatement() ||
                            childPath.isForOfStatement()
                        ) {
                            loopCount++;
                            let depth = 1;
                            let parent = childPath.parentPath;
                            while (parent && parent !== path) {
                                if (
                                    parent.isForStatement() ||
                                    parent.isWhileStatement() ||
                                    parent.isDoWhileStatement() ||
                                    parent.isForInStatement() ||
                                    parent.isForOfStatement()
                                ) {
                                    depth++;
                                }
                                parent = parent.parentPath;
                            }
                            if (depth > maxNestingDepth) {
                                maxNestingDepth = depth;
                            }
                        }
                    }
                });

                functionsAnalysis.push({
                    name,
                    loops: loopCount,
                    nestingDepth: maxNestingDepth,
                    complexity: estimateComplexity(maxNestingDepth, recursionDetected)
                });
            }
        }
    });

    return functionsAnalysis;
}
