import React from "react";
import PostCard from "../PostCard/PostCard";
import { Post } from "../../types/PostsTypes";

type PostCardListProps = {
  posts: Post[];
};

const PostCardList: React.FC<PostCardListProps> = ({ posts }) => {
  if (!posts.length) {
    return <p className="text-gray-500">No posts available.</p>;
  }

  return (
    <ul className="flex flex-wrap gap-4">
      {posts.map((post) => (
        <li key={post.id}>
          <PostCard title={post.title} body={post.body} />
        </li>
      ))}
    </ul>
  );
};

export default PostCardList;
