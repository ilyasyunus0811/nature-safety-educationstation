import { NextRequest, NextResponse } from 'next/server';
import userStore from '@/lib/userStore';

// 获取管理员统计信息
export async function GET(request: NextRequest) {
  try {
    const stats = userStore.getStats();
    const users = userStore.getAllUsers();

    // 收集所有用户的反思
    const allReflections: Array<{
      id: string;
      userId: string;
      username: string;
      scenarioId: string;
      scenarioName: string;
      overallReflection: string;
      createdAt: string;
    }> = [];

    users.forEach(u => {
      if (u.reflections && u.reflections.length > 0) {
        u.reflections.forEach(r => {
          allReflections.push({
            id: `${u.id}-${r.scenarioId}`,
            userId: u.id,
            username: u.username,
            scenarioId: r.scenarioId,
            scenarioName: r.scenarioName,
            overallReflection: r.overallReflection,
            createdAt: r.createdAt,
          });
        });
      }
    });

    return NextResponse.json({
      success: true,
      stats,
      users: users.map(u => ({
        id: u.id,
        username: u.username,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
        lastLoginAt: u.lastLoginAt,
        progress: u.progress,
        reflectionsCount: u.reflections.length,
      })),
      reflections: allReflections.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return NextResponse.json({
      success: false,
      message: '获取统计信息失败',
    });
  }
}

// 删除用户
export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await request.json();
    
    if (!userId) {
      return NextResponse.json({
        success: false,
        message: '用户ID不能为空',
      });
    }
    
    const success = userStore.deleteUser(userId);
    
    if (success) {
      return NextResponse.json({
        success: true,
        message: '用户已删除',
      });
    } else {
      return NextResponse.json({
        success: false,
        message: '删除用户失败',
      });
    }
  } catch (error) {
    console.error('Delete user error:', error);
    return NextResponse.json({
      success: false,
      message: '删除用户失败',
    });
  }
}
