class UploadedFile {
  constructor({ id, user_id, filename, original_name, size, type, path, uploaded_at }) {
    this.id = id;
    this.user_id = user_id;
    this.filename = filename;
    this.original_name = original_name;
    this.size = size;
    this.type = type;
    this.path = path;
    this.uploaded_at = uploaded_at;
  }
}

module.exports = UploadedFile;
