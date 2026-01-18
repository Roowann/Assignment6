const Post = require("../models/Post");
// 1.Create new post
exports.createPost = async (req, res) => {
  const post = new Post(req.body);
  await post.save();
    res.status(201).json(post);

};

// 2.Delete post (owner only)
exports.deletePost = async (req, res) => {
  const post = await post.findByPk(req.params.postId);

  if (post.userId !== req.body.userId) {
    return res.status(403).json({ message: "Not allowed" });
  }

  await post.destroy();
  res.json({ message: "Deleted" });
};

// 3.Get posts with user + comments
exports.postDetails = async (req, res) => {
  const post = await post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, attributes: ["id", "name"] },
      { model: Comment, attributes: ["id", "content"] }
    ]
  });

  res.json(post);
};

// 4.Get posts with comment count
exports.commentCount = async (req, res) => {
  const posts = await Post.findAll({
    attributes: [
      "id",
      "title",
      [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"]
    ],
    include: [{ model: Comment, attributes: [] }],
    group: ["Post.id"]
  });

  res.json(Post);
};

