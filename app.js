const express = require("express");
const app = express();
const db = require("./models");

app.use(express.json());

app.use("/users", require("./routes/user.routes"));
app.use("/posts", require("./routes/post.routes"));
app.use("/comments", require("./routes/comment.routes"));

db.sequelize.sync();

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
