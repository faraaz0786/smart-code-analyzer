export function generateSuggestions(metrics) {
    const issues = [];
    const suggestions = [];

    const {
        cyclomaticComplexity,
        linesOfCode,
        nestingDepth,
        functionCount,
        conditionalCount,
        maxFunctionLength,
        maxParameters
    } = metrics;

    // 1. Cyclomatic Complexity
    if (cyclomaticComplexity > 10) {
        issues.push({
            type: "High Complexity",
            severity: "High",
            message: "Cyclomatic complexity is too high."
        });
        suggestions.push({
            title: "Reduce Branching",
            explanation: "Break the function into smaller functions to reduce branching. This improves readability and unit testability."
        });
    }

    // 2. Deep Nesting
    if (nestingDepth > 3) {
        issues.push({
            type: "Deep Nesting",
            severity: "High",
            message: "Deeply nested logic detected. Consider flattening conditions."
        });
        suggestions.push({
            title: "Flatten Logic",
            explanation: "Use early return patterns to reduce nested conditions.",
            example: `Instead of:

if (a) {
  if (b) {
    doSomething()
  }
}

Prefer:

if (!a || !b) return;
doSomething();`
        });
    }

    // 3. LOC
    if (linesOfCode > 80) {
        issues.push({
            type: "File Too Long",
            severity: "Medium",
            message: "File or overall logic size is large."
        });
        suggestions.push({
            title: "Modularize Code",
            explanation: "Split logic into separate modules or helper functions. Keeping files under 80 lines helps separation of concerns."
        });
    }

    // 4. Excessive Conditionals
    if (conditionalCount > 10) {
        issues.push({
            type: "Excessive Conditionals",
            severity: "High",
            message: "Too many conditional branches detected."
        });
        suggestions.push({
            title: "Simplify Conditionals",
            explanation: "Consider using lookup tables or polymorphism to simplify branching logic instead of repetitive if/else or switch blocks."
        });
    }

    return { issues, suggestions };
}
