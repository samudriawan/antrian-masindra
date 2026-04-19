import { NextResponse } from 'next/server';
import { getNames, addName } from '@/lib/excel';

export async function GET() {
  try {
    const names = getNames();
    return NextResponse.json({ data: names }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newRecord = addName(body);
    return NextResponse.json({ data: newRecord }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
