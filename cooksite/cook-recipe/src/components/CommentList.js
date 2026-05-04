import React from 'react';

const CommentList = ({ comments }) => {
  return (
    <div className="comments-list">
      {comments.map(comment => (
        <div key={comment.id} className="comment-item">
          <strong>{comment.name}</strong>
          <p>"{comment.text}"</p>
        </div>
      ))}
    </div>
  );
};

export default CommentList;