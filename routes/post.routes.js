const express = require("express");
const router = express.Router();

const postController = require("../controllers/post.controller");

// Create post
router.post("/", postController.createPost);

// Delete post (owner only)
router.delete("/:postId", postController.deletePost);

// Get posts with user & comments
router.get("/details", postController.postDetails);

// Get posts with comment count
router.get("/comment-count", postController.commentCount);

module.exports = router;
