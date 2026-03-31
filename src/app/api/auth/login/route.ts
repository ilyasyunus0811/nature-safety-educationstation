import { NextRequest, NextResponse } from 'next/server';
import userStore from '@/lib/userStore';

// 登录
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;
    
    if (!username || !password) {
      return NextResponse.json({
        success: false,
        message: '请输入用户名和密码',
      });
    }
    
    const result = userStore.login(username, password);
    
    if (result.success) {
      return NextResponse.json({
        success: true,
        message: result.message,
        user: result.user,
        token: result.token,
      });
    } else {
      return NextResponse.json({
        success: false,
        message: result.message,
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({
      success: false,
      message: '登录失败，请稍后再试',
    });
  }
}
