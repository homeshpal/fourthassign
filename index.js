const express = require('express');
const mongoose = require('mongoose');
const Blog = require('./models/Blog'); 

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/blogDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('Hello, your server is running!');
});

app.post('/blogs', async (req, res) => {
  try {
    const newBlog = new Blog({
      title: req.body.title,
      content: req.body.content
    });
    await newBlog.save();
    res.status(201).send('Blog saved!');
  } catch (err) {
    res.status(400).send(err);
  }
});

app.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
