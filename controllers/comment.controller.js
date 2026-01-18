const { Comment } = require("../models");
// 1.Bulk create comments
exports.bulkCreate = async (req, res) => {
  const comments = await Comment.bulkCreate(req.body);
  res.json(comments);
};

// 2.Update comment (owner only)
exports.updateComment = async (req, res) => {
  const comment = await Comment.findByPk(req.params.commentId);

  if (comment.userId !== req.body.userId) {
    return res.status(403).json({ message: "Not allowed" });
  }

  comment.content = req.body.content;
  await comment.save();

  res.json(comment);
};

// 3.Find or create comment
exports.findOrCreate = async (req, res) => {
  const result = await Comment.findOrCreate({
    where: req.body
  });
  res.json(result);
};

// 4.Search & count comments
exports.search = async (req, res) => {
  const result = await Comment.findAndCountAll({
    where: {
      content: { [Op.like]: `%${req.query.word}%` }
    }
  });
  res.json(result);
};

// 5.Get newest 3 comments
exports.newest = async (req, res) => {
  const comments = await Comment.findAll({
    where: { postId: req.params.postId },
    limit: 3,
    order: [["createdAt", "DESC"]]
  });
  res.json(comments);
};

// 6.Get comment with user & post
exports.details = async (req, res) => {
  const comment = await Comment.findByPk(req.params.id, {
    include: [User, Post]
  });
  res.json(comment);
};
