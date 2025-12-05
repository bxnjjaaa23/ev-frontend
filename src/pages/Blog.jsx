import React from "react";
import MainLayout from "../templates/MainLayout";
import data from "../data/data";

const Blog = () => {
  return (
    <MainLayout>
      <h2 className="text-center text-white mb-4">Blog</h2>

      {data.blog.map((post) => (
        <div
          key={post.id}
          className="p-4 bg-dark text-white rounded mb-4 shadow"
        >
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </MainLayout>
  );
};

export default Blog;
