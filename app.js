const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", "public/views");

let posts = [];

// Home Page
app.get("/", (req, res) => {
  res.render("index", { posts });
});

// Create Post
app.post("/create", (req, res) => {
  const { author, title, content, category } = req.body;

  const post = {
    id: Date.now(),
    author,
    title,
    content,
    category,
    createdAt: new Date().toLocaleString()
  };

  posts.push(post);

  res.redirect("/");
});

// Edit Page
app.get("/edit/:id", (req, res) => {
  const post = posts.find(
    p => p.id == req.params.id
  );

  res.render("edit", { post });
});

// Update Post
app.post("/update/:id", (req, res) => {
  const post = posts.find(
    p => p.id == req.params.id
  );

  if (post) {
    post.author = req.body.author;
    post.title = req.body.title;
    post.content = req.body.content;
    post.category = req.body.category;
  }

  res.redirect("/");
});

// Delete Post
app.post("/delete/:id", (req, res) => {
  posts = posts.filter(
    p => p.id != req.params.id
  );

  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});