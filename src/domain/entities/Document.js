export class Document {
  constructor(id, title, content, ownerId, status = 'DRAFT', createdAt = null, updatedAt = null, generatedPdf = null) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.ownerId = ownerId;
    this.status = status;
    this.createdAt = createdAt ? new Date(createdAt) : new Date();
    this.updatedAt = updatedAt ? new Date(updatedAt) : new Date();
    this.generatedPdf = generatedPdf;
  }

  isDraft() {
    return this.status === 'DRAFT';
  }

  isPublished() {
    return this.status === 'PUBLISHED';
  }

  publish() {
    this.status = 'PUBLISHED';
    this.updatedAt = new Date();
  }

  archive() {
    this.status = 'ARCHIVED';
    this.updatedAt = new Date();
  }

  updateContent(newContent) {
    this.content = newContent;
    this.updatedAt = new Date();
  }

  isValid() {
    return this.title && this.title.trim().length > 0;
  }
}