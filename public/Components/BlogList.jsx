'use client';
import React, { useEffect, useState } from 'react';
import { blog_data } from '../Assets/assets';
import BlogItem from './BlogItem';
import axios from 'axios';

const BlogList = () => {
  const [menu, setMenu] = useState('All');
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    const { data } = await axios.get('/api/blog');
    setBlogs(data.blogs);
    console.log(data.blogs);
  };
  useEffect(() => {
    fetchBlogs();
  }, []);
  return (
    <div>
      <div className="flex justify-center gap-6 my-10">
        <button
          onClick={() => setMenu('All')}
          className={
            menu === 'All' ? 'bg-black text-white py-1 rounded-sm px-4' : ''
          }
        >
          All
        </button>
        <button
          className={
            menu === 'Technology'
              ? 'bg-black text-white py-1 rounded-sm px-4'
              : ''
          }
          onClick={() => setMenu('Technology')}
        >
          Technology
        </button>
        <button
          className={
            menu === 'Startup' ? 'bg-black text-white py-1 rounded-sm px-4' : ''
          }
          onClick={() => setMenu('Startup')}
        >
          Startup
        </button>
        <button
          className={
            menu === 'Lifestyle'
              ? 'bg-black text-white py-1 rounded-sm px-4'
              : ''
          }
          onClick={() => setMenu('Lifestyle')}
        >
          Lifestyle
        </button>
      </div>
      <div className="flex flex-wrap justify-around gap-1 gap-y-10  xl:mx-24">
        {blogs
          .filter((item) => (menu === 'All' ? true : item.category === menu))
          .map((item, index) => (
            <BlogItem
              key={index}
              id={item._id}
              title={item.title}
              description={item.description}
              category={item.category}
              image={item.image}
            />
          ))}
      </div>
    </div>
  );
};

export default BlogList;
