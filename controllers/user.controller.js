const { User } = require("../models");
//1.Create new user using build & save
exports.signup = async (req, res) => {
  const exists = await User.findOne({
    where: { email: req.body.email }
  });

  if (exists) {
    return res.status(400).json({ message: "Email exists" });
  }

  const user = User.build(req.body); 
  await user.save();                 

  res.json(user);
};

// 2.Create or update user + skip validation
exports.upsertUser = async (req, res) => {
  await User.upsert(
    { id: req.params.id, ...req.body },
    { validate: false }   // ← skip validation
  );
  res.json({ message: "Done" });
};

// 3.Find user by email
exports.getByEmail = async (req, res) => {
  const user = await User.findOne({
    where: { email: req.query.email }
  });
  res.json(user);
};

// 4.Get user by PK without role
exports.getById = async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["role"] }
  });
  res.json(user);
};

