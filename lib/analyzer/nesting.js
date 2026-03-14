export function calculateNestingDepth(ast, traverse) {
    let maxDepth = 0;

    traverse(ast, {
        enter(path) {
            if (
                path.isIfStatement() ||
                path.isForStatement() ||
                path.isWhileStatement() ||
                path.isDoWhileStatement() ||
                path.isSwitchStatement() ||
                path.isCatchClause()
            ) {
                let depth = 1;
                let parent = path.parentPath;

                while (parent) {
                    if (
                        parent.isIfStatement() ||
                        parent.isForStatement() ||
                        parent.isWhileStatement() ||
                        parent.isDoWhileStatement() ||
                        parent.isSwitchStatement() ||
                        parent.isCatchClause()
                    ) {
                        // Only count if it's the actual nested body, not an 'else if' chain.
                        // If the current node is the `alternate` of an IfStatement, don't increment depth
                        // because `else if` is technically nested but logically flat.
                        if (!(parent.isIfStatement() && parent.node.alternate === path.node)) {
                            depth++;
                        }
                    }
                    parent = parent.parentPath;
                }

                if (depth > maxDepth) {
                    maxDepth = depth;
                }
            }
        }
    });

    return maxDepth;
}
