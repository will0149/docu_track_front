import { Document } from '../entities/Document.js';

export class CreateDocumentUseCase {
  constructor(documentRepository, userRepository) {
    this.documentRepository = documentRepository;
    this.userRepository = userRepository;
  }

  async execute(title, content, ownerId) {
    if (!title || !title.trim()) {
      throw new Error('Title is required');
    }

    if (!ownerId) {
      throw new Error('Owner ID is required');
    }

    const owner = await this.userRepository.findById(ownerId);
    if (!owner) {
      throw new Error('Owner not found');
    }

    const document = new Document(
      null,
      title.trim(),
      content || '',
      ownerId
    );

    if (!document.isValid()) {
      throw new Error('Invalid document data');
    }

    return await this.documentRepository.save(document);
  }
}