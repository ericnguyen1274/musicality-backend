const uploadedFilesRepo = require('./uploaded-files.repository');
const fs = require('fs');
const path = require('path');

class UploadedFilesService {
  async upload(user_id, file) {
    const uploadDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filename = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadDir, filename);

    // Move file to uploads directory
    await file.mv(filePath);

    const fileData = {
      user_id,
      filename,
      original_name: file.originalname,
      size: file.size,
      type: file.mimetype,
      path: filePath
    };

    return uploadedFilesRepo.create(fileData);
  }

  async list(user_id) {
    return uploadedFilesRepo.findAllByUser(user_id);
  }

  async get(id) {
    return uploadedFilesRepo.findById(id);
  }

  async remove(id) {
    const file = await uploadedFilesRepo.findById(id);
    if (file) {
      // Delete file from filesystem
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      return uploadedFilesRepo.delete(id);
    }
    return false;
  }
}

module.exports = new UploadedFilesService();
