const fs = require("fs");

const pdfParse = require("pdf-parse");

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No File Uploaded",
      });
    }

    const dataBuffer = fs.readFileSync(
      req.file.path
    );

    const pdfData = await pdfParse(dataBuffer);

    const text = pdfData.text;

    let score = 75;

    let feedback =
      "Good Resume. Add more projects and skills.";

    if (
      text.includes("React") &&
      text.includes("Node")
    ) {
      score = 90;

      feedback =
        "Excellent resume for full stack roles.";
    }

    res.status(200).json({
      score,
      feedback,
      extractedText: text,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Resume Processing Failed",
    });
  }
};