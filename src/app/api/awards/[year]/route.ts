import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
    // URL에서 year 파라미터 추출
    const url = new URL(request.url);
    const pathSegments = url.pathname.split('/');
    const year = pathSegments[pathSegments.length - 1];

    if (!year) {
        return new Response(JSON.stringify({ error: 'Year is required' }), { status: 400 });
    }
    try {
        const jsonDirectory = path.join(process.cwd(), 'data/award');
        const fileContents = await fs.readFile(path.join(jsonDirectory, `${year}.json`), 'utf8');
        const data = JSON.parse(fileContents);
        if (!Array.isArray(data)) {
            console.warn('데이터가 배열 형식이 아닙니다:', data);
            return NextResponse.json([]);
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error:', error);
        return NextResponse.json([], { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    const url = new URL(request.url);
    const pathSegments = url.pathname.split('/');
    const year = pathSegments[pathSegments.length - 1];

    if (!year) {
        return NextResponse.json({ error: 'Year is required' }, { status: 400 });
    }

    try {
        const body = await request.json();
        const jsonDirectory = path.join(process.cwd(), 'data/award');
        const filePath = path.join(jsonDirectory, `${year}.json`);

        await fs.writeFile(filePath, JSON.stringify(body, null, 4), 'utf8');

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Save Error:', error);
        return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
    }
}
