import { NextRequest, NextResponse } from 'next/server';
import { videoStore } from '@/lib/contentStore';

// GET - 获取所有视频
export async function GET() {
  try {
    const videos = videoStore.getAll();
    return NextResponse.json({
      success: true,
      videos,
    });
  } catch (error) {
    console.error('Error fetching videos:', error);
    return NextResponse.json(
      { success: false, message: '获取视频列表失败' },
      { status: 500 }
    );
  }
}

// POST - 添加新视频
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, duration, category, thumbnail, bvid, tags, views } = body;

    // 验证必填字段
    if (!title || !bvid || !category) {
      return NextResponse.json(
        { success: false, message: '标题、BV号和分类为必填项' },
        { status: 400 }
      );
    }

    const newVideo = videoStore.add({
      title,
      description: description || '',
      duration: duration || '0:00',
      category,
      thumbnail: thumbnail || '🎬',
      bvid,
      tags: tags || [],
      views: views || '0',
    });

    return NextResponse.json({
      success: true,
      message: '视频添加成功',
      video: newVideo,
    });
  } catch (error) {
    console.error('Error adding video:', error);
    return NextResponse.json(
      { success: false, message: '添加视频失败' },
      { status: 500 }
    );
  }
}

// PUT - 更新视频
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: '视频ID为必填项' },
        { status: 400 }
      );
    }

    const updatedVideo = videoStore.update(id, updates);

    if (!updatedVideo) {
      return NextResponse.json(
        { success: false, message: '视频不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '视频更新成功',
      video: updatedVideo,
    });
  } catch (error) {
    console.error('Error updating video:', error);
    return NextResponse.json(
      { success: false, message: '更新视频失败' },
      { status: 500 }
    );
  }
}

// DELETE - 删除视频
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: '视频ID为必填项' },
        { status: 400 }
      );
    }

    const success = videoStore.delete(id);

    if (!success) {
      return NextResponse.json(
        { success: false, message: '视频不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '视频删除成功',
    });
  } catch (error) {
    console.error('Error deleting video:', error);
    return NextResponse.json(
      { success: false, message: '删除视频失败' },
      { status: 500 }
    );
  }
}
