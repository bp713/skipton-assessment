import React from "react";

type PostCardProps = {
  title: string;
  body: string;
};

const PostCard: React.FC<PostCardProps> = ({ title, body }) => {
  return (
    <div className="border rounded-xl p-4 w-64 bg-white shadow hover:shadow-md transition-shadow">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <p className="text-gray-700 text-sm">{body}</p>
    </div>
  );
};

export default PostCard;
