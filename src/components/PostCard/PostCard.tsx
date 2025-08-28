import React from "react";
import { Post } from "../../types/PostsTypes";

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => (
  <article className="border rounded-xl p-4 bg-white shadow hover:shadow-md transition-shadow w-full sm:w-auto">
    <h2 className="font-semibold text-lg mb-2">{post.title}</h2>
    <p className="text-gray-700">{post.body}</p>
  </article>
);

export default PostCard;
