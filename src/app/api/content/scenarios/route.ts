import { NextResponse } from 'next/server';
import { scenarios } from '@/data/storyData';

// GET - 获取所有场景
export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      scenarios,
    });
  } catch (error) {
    console.error('Error fetching scenarios:', error);
    return NextResponse.json(
      { success: false, message: '获取场景列表失败' },
      { status: 500 }
    );
  }
}
