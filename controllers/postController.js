const Post = require("../models/Post");


exports.createPost = async (req, res) => {
  const { title, content } = req.body;

  await Post.create({
    title,
    content,
    author: req.user.id   
  });

  res.redirect("/dashboard");
};


exports.deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (post.author.toString() !== req.user.id) {
    return res.send("Not allowed");
  }

  await Post.findByIdAndDelete(req.params.id);

  res.redirect("/dashboard");
};


exports.editPage = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("editPost", { post });
};


exports.updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (post.author.toString() !== req.user.id) {
    return res.send("Not allowed");
  }

  await Post.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    content: req.body.content
  });

  res.redirect("/dashboard");
};