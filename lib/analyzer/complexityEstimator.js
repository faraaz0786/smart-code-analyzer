export function estimateComplexity(nestingDepth, recursionDetected, hasLogarithmic = false) {
    if (recursionDetected) {
        if (nestingDepth === 0) return "O(n)"; // Simplified recursive
        return "O(2^n)"; // Recursive + loops
    }

    if (nestingDepth === 0) return "O(1)";
    if (nestingDepth === 1) return hasLogarithmic ? "O(log n)" : "O(n)";
    if (nestingDepth === 2) return hasLogarithmic ? "O(n log n)" : "O(n²)";

    if (hasLogarithmic) return "O(n² log n)";

    return `O(n${nestingDepth > 3 ? '^' + nestingDepth : '³'})`;
}
