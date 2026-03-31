import { NextRequest, NextResponse } from 'next/server';
import userStore from '@/lib/userStore';

// 注册
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password } = body;
    
    // 验证输入
    if (!username || !email || !password) {
      return NextResponse.json({
        success: false,
        message: '请填写所有必填项',
      });
    }
    
    if (username.length < 3) {
      return NextResponse.json({
        success: false,
        message: '用户名至少需要3个字符',
      });
    }
    
    if (password.length < 6) {
      return NextResponse.json({
        success: false,
        message: '密码至少需要6个字符',
      });
    }
    
    if (!email.includes('@')) {
      return NextResponse.json({
        success: false,
        message: '请输入有效的邮箱地址',
      });
    }
    
    const result = userStore.register(username, email, password);
    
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
    console.error('Register error:', error);
    return NextResponse.json({
      success: false,
      message: '注册失败，请稍后再试',
    });
  }
}
