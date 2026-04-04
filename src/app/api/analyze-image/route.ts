import ZAI from 'z-ai-web-dev-sdk';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST() {
  try {
    const zai = await ZAI.create();
    
    const imagePath = path.join(process.cwd(), 'upload/pasted_image_1775316529171.png');
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    
    const response = await zai.chat.completions.createVision({
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: '这是一个中国地图的截图。请告诉我：用户用红圈标记的区域是哪里？这个区域为什么是空的/没有颜色？请详细分析这个区域在地图上的位置和含义。'
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/png;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      thinking: { type: 'disabled' }
    });

    return NextResponse.json({ 
      result: response.choices[0]?.message?.content 
    });
  } catch (error: any) {
    return NextResponse.json({ 
      error: error.message 
    }, { status: 500 });
  }
}
