class Project {
  constructor({ id, name, description, user_id, data }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.user_id = user_id;
    this.data = data; 
  }
}

module.exports = Project;
