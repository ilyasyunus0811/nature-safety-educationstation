import { NextRequest, NextResponse } from 'next/server';
import { settingsStore } from '@/lib/contentStore';

// GET - 获取系统设置
export async function GET() {
  try {
    const settings = settingsStore.get();
    return NextResponse.json({
      success: true,
      settings,
    });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json(
      { success: false, message: '获取系统设置失败' },
      { status: 500 }
    );
  }
}

// PUT - 更新系统设置
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const updatedSettings = settingsStore.update(body);

    return NextResponse.json({
      success: true,
      message: '系统设置更新成功',
      settings: updatedSettings,
    });
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json(
      { success: false, message: '更新系统设置失败' },
      { status: 500 }
    );
  }
}
