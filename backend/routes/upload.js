const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const Agent = require("../models/Agent");
const Task = require("../models/Task");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    if (file.mimetype.includes("csv")) cb(null, true);
    else cb(new Error("Only CSV files allowed"));
  }
});

router.post("/", upload.single("file"), async (req, res) => {
  const results = [];
  const agents = await Agent.find().limit(5);

  let index = 0;

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      for (let item of results) {
        await Task.create({
          firstName: item.FirstName,
          phone: item.Phone,
          notes: item.Notes,
          agentId: agents[index]._id
        });

        index = (index + 1) % agents.length;
      }

      res.json({ message: "CSV uploaded and tasks distributed" });
    });
});

module.exports = router;
