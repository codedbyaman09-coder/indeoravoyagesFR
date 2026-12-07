import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const getGalleryDir = async () => {
  const dir = path.join(process.cwd(), 'public', 'uploads', 'gallery');
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
  return dir;
};

export async function GET() {
  try {
    const dir = await getGalleryDir();
    const files = await fs.readdir(dir);
    
    // Filter out non-image files if any, and map to URLs
    const images = files
      .filter(f => f.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i))
      .map(f => ({
        name: f,
        url: `/uploads/gallery/${f}`
      }))
      .sort((a, b) => b.name.localeCompare(a.name)); // Sort descending by name (timestamp)

    return NextResponse.json({ success: true, data: images });
  } catch (error) {
    console.error('Gallery GET Error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    // Accept single or multiple files ('images' or 'image' or 'file')
    const files = formData.getAll('images').concat(formData.getAll('image')).concat(formData.getAll('file')).filter(Boolean);

    if (files.length === 0) {
      return NextResponse.json({ success: false, message: 'No file provided' }, { status: 400 });
    }

    const dir = await getGalleryDir();
    const uploadedImages = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (typeof file === 'string') continue;

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const ext = file.name ? file.name.split('.').pop() : 'png';
      const cleanBase = file.name ? file.name.substring(0, file.name.lastIndexOf('.')).replace(/[^a-zA-Z0-9_-]/g, '_') : 'img';
      const fileName = `img-${Date.now()}-${i}-${cleanBase}.${ext}`;
      const filePath = path.join(dir, fileName);

      await fs.writeFile(filePath, buffer);

      uploadedImages.push({
        name: fileName,
        url: `/uploads/gallery/${fileName}`
      });
    }

    return NextResponse.json({ 
      success: true, 
      data: uploadedImages.length === 1 ? uploadedImages[0] : uploadedImages,
      images: uploadedImages
    });
  } catch (error) {
    console.error('Gallery POST Error:', error);
    return NextResponse.json({ success: false, message: 'Upload failed' }, { status: 500 });
  }
}
