export class User {
  constructor(id, email, name, role = 'USER') {
    this.id = id;
    this.email = email;
    this.name = name;
    this.role = role;
    this.createdAt = new Date();
  }

  isAdmin() {
    return this.role === 'ADMIN';
  }

  getDisplayName() {
    return this.name || this.email;
  }

  canEdit(document) {
    return this.isAdmin() || document.ownerId === this.id;
  }

  isValid() {
    return this.email && this.email.includes('@');
  }
}