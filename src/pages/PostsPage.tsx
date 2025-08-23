import React, { useEffect, useState } from "react";
import PostCardList from "../components/PostCardList/PostCardList";

type Post = {
  id: number;
  title: string;
  body: string;
};

const PostsPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-4 text-gray-600">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>
      <PostCardList posts={posts} />
    </div>
  );
};

export default PostsPage;
