export function calculateBigO(ast, traverse) {
    let loopCount = 0;
    let maxNestingDepth = 0;
    let hasLogarithmic = false;
    let recursionDetected = false;
    let recursionDetails = null;

    const patterns = [];
    const loopTree = [];
    const loopStack = [];

    // A map to track function names and check if they are called inside their own body
    const currentFunctions = new Set();

    function enterLoop(path) {
        loopCount++;

        // Depth Calculation
        let depth = 1;
        let parent = path.parentPath;
        while (parent) {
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

        const startLine = path.node.loc ? path.node.loc.start.line : 0;
        const endLine = path.node.loc ? path.node.loc.end.line : 0;
        let kind = path.type.replace('Statement', '');

        const loopNode = {
            id: loopCount,
            kind: kind,
            depth: depth,
            startLine,
            endLine,
            children: []
        };

        if (loopStack.length > 0) {
            loopStack[loopStack.length - 1].children.push(loopNode);
        } else {
            loopTree.push(loopNode);
        }
        loopStack.push(loopNode);

        // Add to flat patterns array for Monaco Code Editor highlighting
        patterns.push({
            type: depth > 1 ? 'nested_loop' : 'loop',
            kind: kind,
            depth: depth,
            startLine,
            endLine
        });

        // Logarithmic pattern detection (i = i / 2, i *= 2)
        path.traverse({
            AssignmentExpression(assignPath) {
                if (assignPath.node.operator === '/=' || assignPath.node.operator === '*=') {
                    hasLogarithmic = true;
                }
            },
            BinaryExpression(binPath) {
                if (binPath.node.operator === '/' || binPath.node.operator === '*') {
                    if (binPath.parentPath.isAssignmentExpression() && binPath.parentPath.node.operator === '=') {
                        hasLogarithmic = true;
                    }
                }
            }
        });
    }

    function exitLoop(path) {
        loopStack.pop();
    }

    traverse(ast, {
        enter(path) {
            // Function Entry
            if (path.isFunctionDeclaration() && path.node.id) {
                currentFunctions.add(path.node.id.name);
            } else if (
                (path.isFunctionExpression() || path.isArrowFunctionExpression()) &&
                path.parent.type === 'VariableDeclarator' &&
                path.parent.id.name
            ) {
                currentFunctions.add(path.parent.id.name);
            }

            // Detect Recursion
            if (path.isCallExpression() && path.node.callee && path.node.callee.name) {
                if (currentFunctions.has(path.node.callee.name)) {
                    let parentFunc = path.findParent(p => p.isFunction());
                    if (parentFunc) {
                        let parentFuncName = null;
                        if (parentFunc.isFunctionDeclaration() && parentFunc.node.id) {
                            parentFuncName = parentFunc.node.id.name;
                        } else if (
                            parentFunc.parent.type === 'VariableDeclarator' &&
                            parentFunc.parent.id.name
                        ) {
                            parentFuncName = parentFunc.parent.id.name;
                        }

                        if (parentFuncName === path.node.callee.name) {
                            recursionDetected = true;
                            recursionDetails = {
                                functionName: parentFuncName,
                                startLine: path.node.loc ? path.node.loc.start.line : 0,
                                endLine: path.node.loc ? path.node.loc.end.line : 0
                            };

                            patterns.push({
                                type: 'recursion',
                                functionName: parentFuncName,
                                startLine: recursionDetails.startLine,
                                endLine: recursionDetails.endLine
                            });
                        }
                    }
                }
            }
        },
        exit(path) {
            // Function Exit Cleanup
            if (path.isFunctionDeclaration() && path.node.id) {
                currentFunctions.delete(path.node.id.name);
            } else if (
                (path.isFunctionExpression() || path.isArrowFunctionExpression()) &&
                path.parent.type === 'VariableDeclarator' &&
                path.parent.id.name
            ) {
                currentFunctions.delete(path.parent.id.name);
            }
        },

        // Loop checks mapping
        ForStatement: { enter: enterLoop, exit: exitLoop },
        WhileStatement: { enter: enterLoop, exit: exitLoop },
        DoWhileStatement: { enter: enterLoop, exit: exitLoop },
        ForInStatement: { enter: enterLoop, exit: exitLoop },
        ForOfStatement: { enter: enterLoop, exit: exitLoop }
    });

    let complexity = "O(1)";
    let explanation = "No loops or recursive patterns detected. Execution time is constant.";

    // Basic rule engine
    if (recursionDetected) {
        if (maxNestingDepth === 0) {
            complexity = "O(n) Recursive";
            explanation = "A recursive function call was detected without nested loops. Complexity scales linearly with the recursion depth, but could be O(2^n) if it branches multiple times inside the recursion.";
        } else {
            complexity = "O(2^n) or worse";
            explanation = "Recursion combined with loops heavily spikes time complexity. The time scales exponentially based on recursion depth and the iteration logic.";
        }
    } else {
        if (maxNestingDepth === 0) {
            complexity = "O(1)";
            explanation = "Straight-line execution path. The algorithm finishes in a predictable amount of time regardless of input size.";
        } else if (maxNestingDepth === 1) {
            if (hasLogarithmic) {
                complexity = "O(log n)";
                explanation = "A loop was detected that halves or doubles the iterator. The total operations grow logarithmically as the input scales.";
            } else {
                complexity = "O(n)";
                explanation = "A single loop iteration level was detected. Operations scale linearly with the input.";
            }
        } else if (maxNestingDepth === 2) {
            if (hasLogarithmic) {
                complexity = "O(n log n)";
                explanation = "Nested loops detected where one loop behaves logarithmically (e.g., halving the iterations). Common in advanced sorting algorithms.";
            } else {
                complexity = "O(n²)";
                explanation = "Two nested loops were detected. Each loop iterates up to n, meaning the total operations grow proportional to n squared.";
            }
        } else if (maxNestingDepth >= 3) {
            if (hasLogarithmic) {
                complexity = "O(n² log n)";
                explanation = "Deeply nested loops where one loop behaves logarithmically.";
            } else {
                complexity = `O(n${maxNestingDepth > 3 ? '^' + maxNestingDepth : '³'})`;
                explanation = `${maxNestingDepth} levels of nested loops tightly coupled. Operations scale exponentially causing devastating performance degradation on medium to large inputs.`;
            }
        }
    }

    return {
        complexity,
        explanation,
        loopCount,
        nestingDepth: maxNestingDepth,
        recursionDetected,
        recursionDetails,
        patterns,
        loopTree
    };
}
