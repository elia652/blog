'use client';

import { assets } from '@/public/Assets/assets';
import axios from 'axios';
import Image from 'next/image';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const page = () => {
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    title: '',
    description: '',
    category: 'Startup',
    author: 'Elia koussa',
    authorImg: '/image.png',
  });
  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('author', data.author);
    formData.append('authorImg', data.authorImg);
    formData.append('image', image);
    try {
      const response = await axios.post('/api/blog', formData);
      if (response.data?.success) {
        toast.success(response.data.message);
        setImage(false);
        setData({
          title: '',
          description: '',
          category: 'Startup',
          author: 'Elia koussa',
          authorImg: '/image.png',
        });
      } else {
        toast.error(response.data?.message || 'Something went wrong');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Upload failed');
      console.log('POST /api/blog error:', error?.response?.data || error);
    }
  };
  return (
    <>
      <form onSubmit={onSubmitHandler} className="pt-5 px-5 sm:pt-12 sm:pl-16">
        <p className="text-xl">Upload thumbnail</p>
        <label htmlFor="image">
          <Image
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt=""
            width={140}
            height={70}
            className="mt-4"
          />
        </label>
        <input
          onChange={(e) => setImage(e.target.files[0])}
          type="file"
          id="image"
          hidden
          required
        />
        <p className="text-xl mt-4">Blog title</p>
        <input
          className="w-full sm:w-[500px] mt-4 px-4 border py-3"
          onChange={onChangeHandler}
          value={data.title}
          name="title"
          type="text"
          placeholder="Type here"
          required
        />
        <p className="text-xl mt-4">Blog Description</p>
        <textarea
          value={data.description}
          onChange={onChangeHandler}
          name="description"
          className="w-full min-h-[39%] max-h-[40%]  sm:w-[500px] mt-4 px-4 border py-3"
          type="text"
          placeholder="write content here"
          required
        />
        <p className="text-xl mt-4">Blog category</p>
        <select
          name="category"
          value={data.category}
          onChange={onChangeHandler}
          className="w-40 mt-4 px-4 py-3 border text-gray-500"
        >
          <option value="Startup">Startup</option>
          <option value="Technology">Technology</option>
          <option value="Lifestyle">Lifestyle</option>
        </select>
        <br />
        <button type="submit" className="mt-8 w-40 h-12 bg-black text-white">
          Add
        </button>
      </form>
    </>
  );
};

export default page;
