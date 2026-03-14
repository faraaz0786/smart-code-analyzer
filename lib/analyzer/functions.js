export function calculateFunctions(ast, traverse) {
    let functionCount = 0;

    traverse(ast, {
        enter(path) {
            if (
                path.isFunctionDeclaration() ||
                path.isFunctionExpression() ||
                path.isArrowFunctionExpression() ||
                path.isObjectMethod() ||
                path.isClassMethod()
            ) {
                functionCount++;
            }
        }
    });

    return functionCount;
}
