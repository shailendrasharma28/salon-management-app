const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

const allowedExtensions = [".png", ".jpg", ".jpeg", ".pdf", ".webp"];

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },

  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const unique = crypto.randomBytes(6).toString("hex");
    cb(null, unique + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (!allowedExtensions.includes(ext)) {
    return cb(new Error("Invalid file type"));
  }

  cb(null, true);
};

const fileUpload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, 
  },
});

module.exports = fileUpload;
