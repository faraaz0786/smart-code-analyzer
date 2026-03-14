export function calculateConditions(ast, traverse) {
    let conditionalCount = 0;

    traverse(ast, {
        enter(path) {
            // Both ternary conditionals and if statements
            if (path.isConditionalExpression() || path.isIfStatement()) {
                conditionalCount++;
            }
        }
    });

    return conditionalCount;
}
