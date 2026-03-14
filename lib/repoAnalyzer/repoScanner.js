import { parseJavaScript } from '../parsers/javascriptParser';
import { parsePython } from '../parsers/pythonParser';
import { parseJava } from '../parsers/javaParser';
import { parseCpp } from '../parsers/cppParser';

export function scanRepository(files) {
    const analysisResults = [];

    let totalLoops = 0;
    let maxNestingDepth = 0;
    let allFunctions = [];

    // 1. Parse each file
    files.forEach(file => {
        let result = null;
        try {
            switch (file.language) {
                case 'python': result = parsePython(file.content); break;
                case 'java': result = parseJava(file.content); break;
                case 'cpp': result = parseCpp(file.content); break;
                default: result = parseJavaScript(file.content); break;
            }

            if (result && result.success) {
                const metrics = result.metrics;

                totalLoops += metrics.bigO.loopCount || 0;
                if (metrics.bigO.nestingDepth > maxNestingDepth) {
                    maxNestingDepth = metrics.bigO.nestingDepth;
                }

                // Track functions globally with file path attached
                const fileFunctions = (metrics.functions || []).map(f => ({
                    ...f,
                    filePath: file.path
                }));
                allFunctions = allFunctions.concat(fileFunctions);

                analysisResults.push({
                    path: file.path,
                    language: file.language,
                    complexity: metrics.bigO.complexity,
                    functionsCount: fileFunctions.length,
                    loops: metrics.bigO.loopCount || 0,
                    nestingDepth: metrics.bigO.nestingDepth || 0
                });
            }
        } catch (e) {
            // Ignore parse failures for individual files
        }
    });

    // 2. Sort by highest complexity files
    const getComplexityRank = (complexityStr) => {
        if (!complexityStr) return 0;
        const order = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(n^4)', 'O(2^n)', 'O(n) Recursive'];
        let rank = order.indexOf(complexityStr);
        if (rank === -1) {
            if (complexityStr.includes('³') || complexityStr.includes('^3')) rank = 5;
            else if (complexityStr.includes('²') || complexityStr.includes('^2')) rank = 4;
            else if (complexityStr.includes('log n')) rank = 3;
            else rank = 2;
        }
        return rank;
    };

    analysisResults.sort((a, b) => getComplexityRank(b.complexity) - getComplexityRank(a.complexity));

    // 3. Find Global Hotspots (Top 10 complex functions)
    const hotspots = allFunctions.sort((a, b) => getComplexityRank(b.complexity) - getComplexityRank(a.complexity)).slice(0, 10);

    // 4. Calculate Average Complexity
    let avgComplexity = 'O(1)';
    if (analysisResults.length > 0) {
        let totalRank = 0;
        analysisResults.forEach(r => { totalRank += getComplexityRank(r.complexity); });
        const avgRank = Math.round(totalRank / analysisResults.length);
        const order = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(n^4)', 'O(2^n)', 'O(n) Recursive'];
        avgComplexity = order[avgRank] || `O(n^${avgRank - 2})`;
    }

    return {
        totalFiles: analysisResults.length,
        averageComplexity: avgComplexity,
        highestComplexityFile: analysisResults.length > 0 ? analysisResults[0] : null,
        fileBreakdown: analysisResults,
        hotspots
    };
}
