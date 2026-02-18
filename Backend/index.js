const express = require("express");
const cors = require("cors");
const BlogModel = require("./connection");

const app = express();
var PORT = 3001;
app.use(express.json());
app.use(cors());

app.post("/add", async (req, res) => {
  try {
    let data = new BlogModel(req.body);
    await data.save();
    res.send({ message: "Data has been posted" });
  } catch (error) {
    console.log(error);
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send("Data has been deleted");
  } catch (error) {
    console.log(error);
  }
});

app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send("Data has been updated");
  } catch (error) {
    console.log(error);
  }
});

app.get("/get", async (req, res) => {
  try {
    let data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});