const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Helper: always read latest data from db.json
function readDB() {
  const data = fs.readFileSync("./db/db.json", "utf-8");
  return JSON.parse(data);
}

app.get('/', (req, res) => {
    blogs = readDB();
  res.render("index", { blogs });
});

app.get('/about', (req, res) => {
  res.render("about");
});

app.get('/contact', (req, res) => {
  res.render("contact");
});

app.get('/blogs', (req, res) => {
  const blogs = readDB();
  res.render("blogs", { blogs });
});

app.get("/blog/:id", (req, res) => {
  const blogs = readDB();
  const blog = blogs.find(b => b.id === parseInt(req.params.id));

  if (!blog) {
    return res.status(404).render("404");
  }

  res.render("blog", { blogs, blog });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
