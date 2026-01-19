const router = require("express").Router();
const Post = require("../models/Post");
// ???????? ???????: ???? ????? ???? ???????? ???????? ?????
router.put("/:id/like", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post.likes.includes(req.body.userId)) {
      await post.updateOne({ $push: { likes: req.body.userId } });
      res.status(200).json("The post has been liked");
    } else {
      await post.updateOne({ $pull: { likes: req.body.userId } });
      res.status(200).json("The post has been disliked");
    }
  } catch (err) { res.status(500).json(err); }
});
module.exports = router;
router.get("/trending", async (req, res) => {
  try {
    const topPosts = await Post.find({}).sort({ "likes.length": -1 }).limit(10);
    res.status(200).json(topPosts);
  } catch (err) { res.status(500).json(err); }
});
