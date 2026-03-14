// Metrics Weighting Config
const WEIGHTS = {
    cyclomatic: 3,
    nesting: 5,
    conditions: 2,
    loc: 0.1
};

export function calculateScoreAndImpact(metrics) {
    const {
        cyclomaticComplexity,
        nestingDepth,
        conditionalCount,
        linesOfCode
    } = metrics;

    const scoreCyclomatic = cyclomaticComplexity * WEIGHTS.cyclomatic;
    const scoreNesting = nestingDepth * WEIGHTS.nesting;
    const scoreConditions = conditionalCount * WEIGHTS.conditions;
    const scoreLoc = linesOfCode * WEIGHTS.loc;

    const totalScoreRaw = scoreCyclomatic + scoreNesting + scoreConditions + scoreLoc;
    const totalScore = Math.min(Math.round(totalScoreRaw), 100); // Cap at 100 for display, or leave unbound. Let's cap at 100

    // Determine Impact (Percentage of total score)
    const safeTotal = totalScoreRaw || 1; // prevent divide by zero

    const impacts = [
        { name: "Cyclomatic Complexity", impactValue: scoreCyclomatic, percentage: Math.round((scoreCyclomatic / safeTotal) * 100) },
        { name: "Nesting Depth", impactValue: scoreNesting, percentage: Math.round((scoreNesting / safeTotal) * 100) },
        { name: "Conditions", impactValue: scoreConditions, percentage: Math.round((scoreConditions / safeTotal) * 100) },
        { name: "Lines of Code", impactValue: scoreLoc, percentage: Math.round((scoreLoc / safeTotal) * 100) }
    ].sort((a, b) => b.impactValue - a.impactValue); // sort highest impact first

    // Map to categories
    impacts.forEach(item => {
        if (item.percentage >= 40) item.level = 'High';
        else if (item.percentage >= 20) item.level = 'Medium';
        else item.level = 'Low';
    });

    return {
        score: totalScore,
        scoreRaw: Math.round(totalScoreRaw),
        impacts
    };
}
