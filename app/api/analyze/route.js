import { NextResponse } from 'next/server';
import { parseJavaScript } from '@/lib/parsers/javascriptParser';
import { parsePython } from '@/lib/parsers/pythonParser';
import { parseJava } from '@/lib/parsers/javaParser';
import { parseCpp } from '@/lib/parsers/cppParser';
import { getOptimization } from '@/lib/analyzer/optimizationEngine';


export async function POST(req) {
    try {
        const body = await req.json();
        const { code, language = 'javascript' } = body;

        if (typeof code !== 'string') {
            return NextResponse.json({ error: 'Code must be a string' }, { status: 400 });
        }

        if (!code.trim()) {
            return NextResponse.json({
                cyclomaticComplexity: 0,
                linesOfCode: 0,
                nestingDepth: 0,
                functionCount: 0,
                conditionalCount: 0,
                issues: [],
                suggestions: [],
                functions: []
            });
        }

        let result;
        switch (language.toLowerCase()) {
            case 'python':
                result = parsePython(code);
                break;
            case 'java':
                result = parseJava(code);
                break;
            case 'cpp':
            case 'c++':
                result = parseCpp(code);
                break;
            case 'javascript':
            default:
                result = parseJavaScript(code);
                break;
        }

        if (!result.success) {
            return NextResponse.json({ error: result.error }, { status: 422 });
        }

        // Unpack metrics and add issues, suggestions at the top level for the frontend
        const payload = {
            language: result.language,
            cyclomaticComplexity: result.metrics.cyclomaticComplexity,
            linesOfCode: result.metrics.linesOfCode,
            nestingDepth: result.metrics.nestingDepth,
            functionCount: result.metrics.functionCount,
            conditionalCount: result.metrics.conditionalCount,
            issues: result.metrics.issues,
            suggestions: result.metrics.suggestions,
            score: result.metrics.score,
            scoreRaw: result.metrics.scoreRaw,
            impacts: result.metrics.impacts,
            bigO: result.metrics.bigO,
            functions: result.metrics.functions || [],
            optimization: getOptimization(code, result.metrics.bigO?.complexity)
        };

        // Asynchronously save to MongoDB
        import('@/lib/db/mongodb').then(({ default: clientPromise }) => {
            clientPromise.then(async (client) => {
                try {
                    const db = client.db('smart-code-analyzer');
                    const historyRecord = {
                        language: result.language,
                        codeSnippet: code.substring(0, 1000), // Max 1000 chars
                        complexity: result.metrics.bigO?.complexity || 'O(1)', // Switched key to match user request "complexity"
                        loops: result.metrics.bigO?.loopCount || 0,
                        nestingDepth: result.metrics.bigO?.nestingDepth || 0,
                        recursionDetected: (result.metrics.bigO?.recursionDetails?.length || 0) > 0,
                        explanation: result.metrics.bigO?.explanation || '',
                        createdAt: new Date()
                    };
                    await db.collection('analysis_history').insertOne(historyRecord);
                } catch (err) {
                    console.error("Failed to save history:", err);
                }
            }).catch(err => {
                console.error("Failed to connect to DB for history:", err);
            });
        });

        return NextResponse.json(payload, { status: 200 });
    } catch (error) {
        console.error('Analysis error:', error);
        return NextResponse.json({ error: 'Internal server error while analyzing code.' }, { status: 500 });
    }
}
