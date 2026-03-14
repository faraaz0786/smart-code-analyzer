export function calculateComplexity(ast, traverse) {
  let complexity = 1;

  traverse(ast, {
    enter(path) {
      if (
        path.isIfStatement() ||
        path.isForStatement() ||
        path.isWhileStatement() ||
        path.isCatchClause() ||
        (path.isSwitchCase() && path.node.test !== null) // Ignore 'default' cases
      ) {
        complexity++;
      } else if (path.isLogicalExpression()) {
        const operator = path.node.operator;
        if (operator === '&&' || operator === '||') {
          complexity++;
        }
      }
    }
  });

  return complexity;
}
