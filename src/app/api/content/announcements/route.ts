import { NextRequest, NextResponse } from 'next/server';
import { announcementStore } from '@/lib/contentStore';

// GET - 获取所有公告
export async function GET() {
  try {
    const announcements = announcementStore.getAll();
    return NextResponse.json({
      success: true,
      announcements,
    });
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return NextResponse.json(
      { success: false, message: '获取公告列表失败' },
      { status: 500 }
    );
  }
}

// POST - 添加新公告
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, type, isActive } = body;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, message: '标题和内容为必填项' },
        { status: 400 }
      );
    }

    const newAnnouncement = announcementStore.add({
      title,
      content,
      type: type || 'info',
      isActive: isActive !== undefined ? isActive : true,
    });

    return NextResponse.json({
      success: true,
      message: '公告添加成功',
      announcement: newAnnouncement,
    });
  } catch (error) {
    console.error('Error adding announcement:', error);
    return NextResponse.json(
      { success: false, message: '添加公告失败' },
      { status: 500 }
    );
  }
}

// PUT - 更新公告
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: '公告ID为必填项' },
        { status: 400 }
      );
    }

    const updatedAnnouncement = announcementStore.update(id, updates);

    if (!updatedAnnouncement) {
      return NextResponse.json(
        { success: false, message: '公告不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '公告更新成功',
      announcement: updatedAnnouncement,
    });
  } catch (error) {
    console.error('Error updating announcement:', error);
    return NextResponse.json(
      { success: false, message: '更新公告失败' },
      { status: 500 }
    );
  }
}

// DELETE - 删除公告
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: '公告ID为必填项' },
        { status: 400 }
      );
    }

    const success = announcementStore.delete(id);

    if (!success) {
      return NextResponse.json(
        { success: false, message: '公告不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '公告删除成功',
    });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    return NextResponse.json(
      { success: false, message: '删除公告失败' },
      { status: 500 }
    );
  }
}
