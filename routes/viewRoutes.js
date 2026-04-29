const router = require("express").Router();
const auth = require("../middlewares/auth");
const Post = require("../models/Post");

router.get("/", (req, res) => res.render("login"));

router.get("/login", (req, res) => res.render("login"));

router.get("/register", (req, res) => res.render("register"));

router.get("/dashboard", auth, async (req, res) => {
  const posts = await Post.find().populate("author");
  res.render("dashboard", { posts });
});

router.get("/create", auth, (req, res) => {
  res.render("createPost");
});

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
});

module.exports = router;