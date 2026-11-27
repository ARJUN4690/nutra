const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

//routes
const route = require("./routes/routes");

app.use("/", route);

//staticfiles
app.use(express.static(path.join(__dirname, "frontend")));

//handlebars
const { engine } = require("express-handlebars");

app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
  }),
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
