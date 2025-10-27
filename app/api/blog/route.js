// app/api/blog/route.js
import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { ConnectDb } from '@/public/lib/config/db';
import Blog from '@/public/lib/models/BlogModel';
const fs = require('fs');
export async function GET(request) {
  try {
    await ConnectDb();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const blog = await Blog.findById(id).lean();
      if (!blog)
        return NextResponse.json(
          { success: false, message: 'Not found' },
          { status: 404 }
        );
      return NextResponse.json(blog);
    }

    const blogs = await Blog.find({}).lean();
    return NextResponse.json({ success: true, blogs });
  } catch (err) {
    console.error('GET /api/blog failed:', err);
    return NextResponse.json(
      { success: false, message: err?.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await ConnectDb();

    const formData = await request.formData();

    const image = formData.get('image');
    if (!image || typeof image === 'string') {
      return NextResponse.json(
        { success: false, message: 'Field "image" must be a file' },
        { status: 400 }
      );
    }

    const ts = Date.now();
    const buffer = Buffer.from(await image.arrayBuffer());
    const path = `./public/${ts}_${image.name}`;
    await writeFile(path, buffer);
    const imgUrl = `/${ts}_${image.name}`;

    let authorImg = '/profile.png';

    const rawAuthorImg = formData.get('authorImg');
    if (rawAuthorImg && typeof rawAuthorImg !== 'string') {
      // it's a File → save it
      const ts2 = Date.now();
      const buf2 = Buffer.from(await rawAuthorImg.arrayBuffer());
      const p2 = `./public/${ts2}_${rawAuthorImg.name}`;
      await writeFile(p2, buf2);
      authorImg = `/${ts2}_${rawAuthorImg.name}`;
    } else if (typeof rawAuthorImg === 'string' && rawAuthorImg.trim()) {
      // it's a string → ensure valid src for next/image
      authorImg =
        rawAuthorImg.startsWith('/') || rawAuthorImg.startsWith('http')
          ? rawAuthorImg
          : `/${rawAuthorImg}`;
    }

    const blogData = {
      title: String(formData.get('title') || ''),
      description: String(formData.get('description') || ''),
      category: String(formData.get('category') || ''),
      author: String(formData.get('author') || ''),
      image: imgUrl,
      authorImg, // ✅ guaranteed valid: starts with "/" or "http", or default
    };

    await Blog.create(blogData);
    return NextResponse.json({ success: true, message: 'Blog Added' });
  } catch (err) {
    console.error('POST /api/blog failed:', err);
    return NextResponse.json(
      { success: false, message: err?.message || 'Server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const id = await request.nextUrl.searchParams.get('id');
  const blog = await Blog.findById(id);
  fs.unlink(`./public${blog.image}`, () => {});
  await Blog.findByIdAndDelete(id);
  return NextResponse.json({ msg: 'Blog deleted' });
}
