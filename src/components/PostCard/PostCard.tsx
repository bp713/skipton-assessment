import React from "react";

type PostCardProps = {
  title: string;
  body: string;
};

const PostCard: React.FC<PostCardProps> = ({ title, body }) => {
  return (
    <article className="border rounded-xl p-4 w-64 bg-white shadow hover:shadow-md transition-shadow">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <p className="text-gray-700 text-sm">{body}</p>
    </article>
  );
};

// Could wrap in React.memo for performance optimization if list grows large
export default PostCard;
