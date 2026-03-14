import { NextResponse } from 'next/server';
import { fetchRepositoryFiles } from '@/lib/repoAnalyzer/githubFetcher';
import { scanRepository } from '@/lib/repoAnalyzer/repoScanner';

export async function POST(req) {
    try {
        const body = await req.json();
        const { repoUrl } = body;

        if (!repoUrl || typeof repoUrl !== 'string') {
            return NextResponse.json({ error: 'Valid GitHub repository URL is required.' }, { status: 400 });
        }

        // 1. Fetch Files
        const fetchResult = await fetchRepositoryFiles(repoUrl);
        if (!fetchResult.success) {
            return NextResponse.json({ error: fetchResult.error }, { status: 422 });
        }

        if (fetchResult.files.length === 0) {
            return NextResponse.json({ error: 'No supported languages found in the repository.' }, { status: 404 });
        }

        // 2. Scan and Output Metrics
        const analysis = scanRepository(fetchResult.files);

        // Async save to MongoDB
        import('@/lib/db/mongodb').then(({ default: clientPromise }) => {
            clientPromise.then(async (client) => {
                try {
                    const db = client.db('smart-code-analyzer');
                    const historyRecord = {
                        repoUrl: repoUrl,
                        filesAnalyzed: analysis.totalFiles,
                        highestComplexity: analysis.highestComplexityFile ? analysis.highestComplexityFile.complexity : 'O(1)',
                        highestComplexityFile: analysis.highestComplexityFile ? analysis.highestComplexityFile.path : null,
                        averageComplexity: analysis.averageComplexity,
                        createdAt: new Date()
                    };
                    await db.collection('repo_history').insertOne(historyRecord);
                } catch (err) {
                    console.error("Failed to save repo history:", err);
                }
            }).catch(err => {
                console.error("Failed to connect to DB for repo history:", err);
            });
        });

        return NextResponse.json({
            success: true,
            totalFilesParsed: fetchResult.totalFiltered,
            scannedFileCount: analysis.totalFiles,
            averageComplexity: analysis.averageComplexity,
            highestComplexityFile: analysis.highestComplexityFile,
            hotspots: analysis.hotspots,
            files: analysis.fileBreakdown
        }, { status: 200 });

    } catch (error) {
        console.error('Repo Analysis error:', error);
        return NextResponse.json({ error: 'Internal server error while analyzing repository.' }, { status: 500 });
    }
}
