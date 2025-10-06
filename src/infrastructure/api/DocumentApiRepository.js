import { Document } from '../../domain/entities/Document.js';
import { DocumentRepository } from '../../domain/repositories/DocumentRepository.js';

export class DocumentApiRepository extends DocumentRepository {
  constructor(apiClient) {
    super();
    this.apiClient = apiClient;
  }

  async findById(id) {
    try {
      const response = await this.apiClient.get(`/api/operation-process/${id}/`);
      const docData = response;

      return new Document(
        docData.id,
        docData.title,
        docData.details,
        docData.user,
        docData.state,
        docData.created_at,
        docData.updated_at,
        docData.generated_pdf
      );
    } catch (error) {
      if (error.message.includes('404')) {
        return null;
      }
      throw new Error(`Failed to fetch document: ${error.message}`);
    }
  }

  async findByOwner() {
    try {
      const response = await this.apiClient.get(`/api/operation-process/list/`);
      console.log(response);
      return response.results.map(docData => new Document(
        docData.id,
        docData.title,
        docData.details,
        docData.user,
        docData.state,
        docData.created_at,
        docData.updated_at,
        docData.generated_pdf
      ));
    } catch (error) {
      throw new Error(`Failed to fetch documents: ${error.message}`);
    }
  }

  async save(document) {
    try {
      const docData = {
        title: document.title,
        details: document.content,
        state: document.status
      };

      let response;
      if (document.id) {
        // API doesn't have update endpoint, using state update
        response = await this.apiClient.patch(
          `/api/operation-process/${document.id}/update-state/`,
          docData
        );
      } else {
        response = await this.apiClient.post('/api/operation-process/', docData);
      }

      return new Document(
        response.id,
        response.title,
        response.details,
        response.user,
        response.state
      );
    } catch (error) {
      throw new Error(`Failed to save document: ${error.message}`);
    }
  }

  async delete() {
    try {
      // API doesn't have delete endpoint - not available in Swagger
      throw new Error('Delete operation not supported by API');
    } catch (error) {
      throw new Error(`Failed to delete document: ${error.message}`);
    }
  }

  async findAll(page = null) {
    try {
      const endpoint = page
        ? `/api/operation-process/list/?page=${page}`
        : '/api/operation-process/list/';
      const response = await this.apiClient.get(endpoint);

      return response.results.map(docData => new Document(
        docData.id,
        docData.title,
        docData.details,
        docData.user,
        docData.state,
        docData.created_at,
        docData.updated_at,
        docData.generated_pdf
      ));
    } catch (error) {
      throw new Error(`Failed to fetch documents: ${error.message}`);
    }
  }

  async findByStatus(status, page = null) {
    try {
      const endpoint = page
        ? `/api/operation-process/list/?state=${status}&page=${page}`
        : `/api/operation-process/list/?state=${status}`;
      const response = await this.apiClient.get(endpoint);

      return response.results.map(docData => new Document(
        docData.id,
        docData.title,
        docData.details,
        docData.user,
        docData.state,
        docData.created_at,
        docData.updated_at,
        docData.generated_pdf
      ));
    } catch (error) {
      throw new Error(`Failed to fetch documents by status: ${error.message}`);
    }
  }
}