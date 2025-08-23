import React from "react";
import PostCard from "../PostCard/PostCard";

type Post = {
  id: number;
  title: string;
  body: string;
};

type PostCardListProps = {
  posts: Post[];
};

const PostCardList: React.FC<PostCardListProps> = ({ posts }) => {
  if (!posts.length) {
    return <p className="text-gray-500">No posts available.</p>;
  }

  return (
    <div className="flex flex-wrap gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} title={post.title} body={post.body} />
      ))}
    </div>
  );
};

export default PostCardList;
