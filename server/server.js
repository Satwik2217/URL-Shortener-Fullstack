const mongoose = require("mongoose");

const path = require("path");

require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const app = express();
const Url = require("./dataModel");

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "client")));

const port = process.env.PORT || 3000;

const DB = process.env.DATABASE.replace(
  "<db_password>",
  process.env.DB_PASSWORD
);

mongoose
  .connect(DB, {})
  .then((con) => {
    console.log(`connection established successfully!`);
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);

    process.exit(1);
  });

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "client", "index.html"));
});

app.post("/urls", async (req, res) => {
  if (!req.body) {
    return res.status(400).json({
      status: "fail",
      message: "the body data is not present, check again!",
    });
  }

  const newUrl = await Url.create({
    link: req.body.link,
  });

  res.status(200).json({
    status: "success",
    data: {
      shortUrl: `${req.protocol}://${req.get("host")}/${newUrl.shortCode}`,
    },
  });
});

app.get("/urls", (req, res) => {
  console.log(Url);
  res.status(200).send("Done!");
});

app.get("/:shortCode", async (req, res) => {
  try {
    const requestedCode = req.params.shortCode;

    const urlEntry = await Url.findOne({ shortCode: requestedCode });

    if (urlEntry) {
      return res.redirect(urlEntry.link);
    } else {
      return res.status(404).send("URL not found or expired");
    }
  } catch (err) {
    console.error("Redirection Error", err);
    return res.status(500).send(`Server Error during looking up!`);
  }
});

app.listen(port, () => {
  console.log(`listening to port ${port}`);
});
