import React, { useState } from "react";

function Challenge1() {
  // 1️⃣ Like related state
  const [likeCount, setLikeCount] = useState(10);   // starting likes
  const [hasLiked, setHasLiked] = useState(false);  // has current user liked?

  // 2️⃣ Comment related state
  const [comments, setComments] = useState([
    "Nice post!",
    "Awesome, keep it up! ",
  ]);

  const [newComment, setNewComment] = useState(""); // input box value

  // 3️⃣ Handle Like / Unlike
  const handleLike = () => {
    if (hasLiked) {
      // already liked → unlike
      setLikeCount(prev => prev - 1);
      setHasLiked(false);
    } else {
      // not liked → like
      setLikeCount(prev => prev + 1);
      setHasLiked(true);
    }
  };

  // 4️⃣ Handle new comment submit
  const handleAddComment = (e) => {
    e.preventDefault(); // don't relaod the page when form is submitted

    if (newComment.trim() === "") return; // empty mat add karo

    // add comments in a new comment array
    setComments(prevComments => [...prevComments, newComment.trim()]);
    setNewComment(""); // input clear
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "16px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontFamily: "sans-serif",
      }}
    >
      <h2>My post</h2>
      <p>This is a sample post like Instagram/Facebook style.</p>

      {/* Likes Section */}
      <div style={{ marginTop: "12px" }}>
        <button onClick={handleLike}>
          {hasLiked ? "💔 Unlike" : "❤️ Like"}
        </button>
        <span style={{ marginLeft: "8px" }}>
          {likeCount} {likeCount === 1 ? "like" : "likes"}
        </span>
      </div>

      {/* Comments List */}
      <div style={{ marginTop: "16px" }}>
        <h4>Comments ({comments.length})</h4>
        <ul>
          {comments.map((comment, index) => (
            <li key={index}>• {comment}</li>
          ))}
        </ul>
      </div>

      {/* Add New Comment */}
      <form onSubmit={handleAddComment} style={{ marginTop: "12px" }}>
        <input
          type="text"
          value={newComment}
          placeholder="Add a comment..."
          onChange={(e) => setNewComment(e.target.value)}
          style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
        />
        <button type="submit" style={{ marginTop: "8px" }}>
          Comment
        </button>
      </form>
    </div>
  );
}

export default Challenge1;
