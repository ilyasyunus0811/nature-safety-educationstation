import { NextRequest, NextResponse } from 'next/server';
import userStore from '@/lib/userStore';

// 获取当前用户信息
export async function GET(request: NextRequest) {
  try {
    // 从请求头获取用户ID（简化版，实际应该使用JWT验证）
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({
        success: false,
        message: '未登录',
        user: null,
      });
    }
    
    const user = userStore.getUser(userId);
    
    if (!user) {
      return NextResponse.json({
        success: false,
        message: '用户不存在',
        user: null,
      });
    }
    
    return NextResponse.json({
      success: true,
      user: user,
    });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json({
      success: false,
      message: '获取用户信息失败',
      user: null,
    });
  }
}
