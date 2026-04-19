import { NextResponse } from 'next/server';
import { updateName, deleteName } from '@/lib/excel';

export async function PUT(request: Request, props: { params: Promise<{ nama: string }> }) {
  try {
    const params = await props.params;
    const body = await request.json();
    const updatedRecord = updateName(params.nama, body);
    return NextResponse.json({ data: updatedRecord }, { status: 200 });
  } catch (error: any) {
    if (error.message === 'Record not found') {
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request, props: { params: Promise<{ nama: string }> }) {
  try {
    const params = await props.params;
    deleteName(params.nama);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    if (error.message === 'Record not found') {
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
