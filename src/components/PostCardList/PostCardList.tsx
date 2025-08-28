import React from "react";
import PostCard from "../PostCard/PostCard";
import { Post } from "../../types/PostsTypes";

interface PostCardListProps {
  posts: Post[];
}

const PostCardList: React.FC<PostCardListProps> = ({ posts }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    {posts?.map((post) => (
      <li key={post.id}>
        <PostCard post={post} />
      </li>
    )) || []}
  </ul>
);

export default PostCardList;
