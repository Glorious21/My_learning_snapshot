import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
const hour = new Date().getHours();

  const data = {
  title: "MY LEARNING SHAPSHOT",
  hours: hour,
  day: new Date().toLocaleDateString("en-US", { weekday: "long" }),
  greeting: hour < 12 ? "Good Morning!" : "Good Evening!"
};
  res.render("index.ejs", data);
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
