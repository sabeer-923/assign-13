const { postModel } = require("../model/postModel.js");

// GET /api/posts/getPosts
const getPosts = async (req, res, next) => {
  try {
    const postList = await postModel.find();
    return res.status(200).json({
      data: postList,
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/posts/addPosts
const addPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const exist = await postModel.findOne({ title });
    if (exist) {
      return res.status(400).json({ message: "Post already exists" });
    }

    const post = new postModel({ title, content });
    await post.save();

    return res.status(201).json({
      message: "Post added successfully",
      post,
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/posts/post/:id
const updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }

    if (!title && !content) {
      return res.status(400).json({ message: "Any field is required" });
    }

    const updatedPost = await postModel.findByIdAndUpdate(
      id,
      { title, content },
      { new: true }
    );

    return res.status(200).json({
      message: "Post updated successfully",
      data: updatedPost,
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/posts/delPosts/:id
const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }

    await postModel.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Post deleted successfully",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

// 👈 IMPORTANT: export cheyyunnathu
module.exports = {
  getPosts,
  addPost,
  updatePost,
  deletePost,
};
