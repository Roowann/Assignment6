const express = require("express");
const router = express.Router();

const commentController = require("../controllers/comment.controller");

// Bulk create comments
router.post("/", commentController.bulkCreate);

// Update comment (owner only)
router.patch("/:commentId", commentController.updateComment);

// Find or create comment
router.post("/find-or-create", commentController.findOrCreate);

// Search comments + count
router.get("/search", commentController.search);

// Get newest 3 comments for a post
router.get("/newest/:postId", commentController.newest);

// Get comment details with user & post
router.get("/details/:id", commentController.details);

module.exports = router;
