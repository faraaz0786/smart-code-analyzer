import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db/mongodb';

export const revalidate = 0; // Disable static caching for history route

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db('smart-code-analyzer');

        // Fetch last 20 code analyses from 'analysis_history' collection
        const history = await db.collection('analysis_history')
            .find({})
            .sort({ createdAt: -1 })
            .limit(20)
            .toArray();

        return NextResponse.json({
            success: true,
            history
        }, { status: 200 });
    } catch (error) {
        console.error("Failed to fetch history:", error);
        return NextResponse.json({ error: 'Failed to fetch history data' }, { status: 500 });
    }
}
