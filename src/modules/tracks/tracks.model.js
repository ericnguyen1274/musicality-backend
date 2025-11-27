class Track {
  constructor({ id, title, project_id, created_at, updated_at }) {
    this.id = id;
    this.title = title;
    this.project_id = project_id;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}

module.exports = Track;
