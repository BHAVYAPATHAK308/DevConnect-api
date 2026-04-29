const router = require("express").Router();
const auth = require("../middlewares/auth");

const {
  createPost,
  deletePost,
  editPage,
  updatePost
} = require("../controllers/postController");

router.post("/", auth, createPost);

router.get("/delete/:id", auth, deletePost);

router.get("/edit/:id", auth, editPage);

router.post("/edit/:id", auth, updatePost);

module.exports = router;