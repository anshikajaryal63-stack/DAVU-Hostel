import multer from "multer";
import path from "path";

// Storage settings
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/complaints/");
  },
  filename(req, file, cb) {
    cb(
      null,
      `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`
    );
  },
});

function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png|gif/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = filetypes.test(file.mimetype);

  if (mime && filetypes.test(ext)) cb(null, true);
  else cb("Images only!");
}

export const upload = multer({
  storage,
  fileFilter(req, file, cb) {
    checkFileType(file, cb);
  },
});
