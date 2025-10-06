import { useState } from 'react';
import { CreateDocumentUseCase } from '../../domain/usecases/CreateDocumentUseCase.js';
import { DocumentApiRepository } from '../../infrastructure/api/DocumentApiRepository.js';
import { UserApiRepository } from '../../infrastructure/api/UserApiRepository.js';
import { apiClient } from '../../infrastructure/api/ApiClient.js';

export const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const documentRepository = new DocumentApiRepository(apiClient);
  const userRepository = new UserApiRepository(apiClient);
  const createDocumentUseCase = new CreateDocumentUseCase(documentRepository, userRepository);

  const getDocument = async (documentId) => {
    setLoading(true);
    setError(null);
    
    try {
      const document = await documentRepository.findById(documentId);
      return document;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getAllDocuments = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const allDocuments = await documentRepository.findAll();
      setDocuments(allDocuments);
      return allDocuments;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getDocumentsByOwner = async (ownerId) => {
    setLoading(true);
    setError(null);
    
    try {
      const ownerDocuments = await documentRepository.findByOwner(ownerId);
      setDocuments(ownerDocuments);
      return ownerDocuments;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createDocument = async (title, content, ownerId) => {
    setLoading(true);
    setError(null);
    
    try {
      const newDocument = await createDocumentUseCase.execute(title, content, ownerId);
      setDocuments(prev => [...prev, newDocument]);
      return newDocument;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateDocument = async (document) => {
    setLoading(true);
    setError(null);
    
    try {
      const updatedDocument = await documentRepository.save(document);
      setDocuments(prev => prev.map(d => d.id === document.id ? updatedDocument : d));
      return updatedDocument;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDocument = async (documentId) => {
    setLoading(true);
    setError(null);
    
    try {
      await documentRepository.delete(documentId);
      setDocuments(prev => prev.filter(d => d.id !== documentId));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const publishDocument = async (document) => {
    document.publish();
    return await updateDocument(document);
  };

  const archiveDocument = async (document) => {
    document.archive();
    return await updateDocument(document);
  };

  return {
    documents,
    loading,
    error,
    getDocument,
    getAllDocuments,
    getDocumentsByOwner,
    createDocument,
    updateDocument,
    deleteDocument,
    publishDocument,
    archiveDocument,
  };
};