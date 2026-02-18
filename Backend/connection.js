const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://fayispalakkal5_db_user:fayisp@cluster0.te2v3h0.mongodb.net/?appName=Cluster0")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("Database Connection Error: ", error);
  });

const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
});

const BlogModel = mongoose.model("blog", schema);

module.exports = BlogModel;