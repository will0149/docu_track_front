import React, { useState } from 'react';
import { Container, Card, Form, Spinner, Alert, ListGroup, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button.js';
import { apiClient } from '../../infrastructure/api/ApiClient.js';
import { ProcessApiRepository } from '../../infrastructure/api/ProcessApiRepository.js';

export const ProcessCreatePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    details: '',
    state: 'RECIBIDO'
  });
  const [files, setFiles] = useState([]);

  const processRepository = new ProcessApiRepository(apiClient);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const filesWithPreview = selectedFiles.map(file => ({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    }));
    setFiles(prev => [...prev, ...filesWithPreview]);
  };

  const removeFile = (index) => {
    setFiles(prev => {
      const newFiles = [...prev];
      // Revoke object URL to prevent memory leaks
      if (newFiles[index].preview) {
        URL.revokeObjectURL(newFiles[index].preview);
      }
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formDataWithFiles = new FormData();
      formDataWithFiles.append('title', formData.title);
      formDataWithFiles.append('details', formData.details);
      formDataWithFiles.append('state', formData.state);

      files.forEach((fileObj) => {
        formDataWithFiles.append('files', fileObj.file);
      });

      // Note: You may need to update the API client to handle FormData
      await processRepository.create(formDataWithFiles);

      // Cleanup previews
      files.forEach(f => {
        if (f.preview) URL.revokeObjectURL(f.preview);
      });

      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to create process');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    // Cleanup previews
    files.forEach(f => {
      if (f.preview) URL.revokeObjectURL(f.preview);
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-vh-100 bg-light py-5">
      <Container>
        <div className="mb-4">
          <h1 className="h3 fw-bold">Create New Process</h1>
          <p className="text-muted">Fill in the details to create a new process</p>
        </div>

        <Card>
          <Card.Body>
            {error && (
              <Alert variant="danger" dismissible onClose={() => setError(null)}>
                {error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Title <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter process title"
                  required
                  maxLength={200}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Details <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Enter process details"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Upload Files</Form.Label>
                <Form.Control
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  accept="*/*"
                />
                <Form.Text className="text-muted">
                  You can select multiple files. Images will be previewed below.
                </Form.Text>
              </Form.Group>

              {files.length > 0 && (
                <div className="mb-4">
                  <h6 className="mb-3">Selected Files ({files.length})</h6>
                  <ListGroup>
                    {files.map((fileObj, index) => (
                      <ListGroup.Item key={index} className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-3 flex-grow-1">
                          {fileObj.preview ? (
                            <img
                              src={fileObj.preview}
                              alt={fileObj.name}
                              style={{
                                width: '60px',
                                height: '60px',
                                objectFit: 'cover',
                                borderRadius: '4px'
                              }}
                            />
                          ) : (
                            <div
                              className="bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center"
                              style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '4px'
                              }}
                            >
                              <i className="bi bi-file-earmark" style={{ fontSize: '24px' }}></i>
                            </div>
                          )}
                          <div>
                            <div className="fw-medium">{fileObj.name}</div>
                            <div className="small text-muted">
                              {formatFileSize(fileObj.size)}
                              <Badge bg="secondary" className="ms-2">
                                {fileObj.type || 'Unknown'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="small"
                          onClick={() => removeFile(index)}
                        >
                          Remove
                        </Button>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </div>
              )}

              <div className="d-flex gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        className="me-2"
                      />
                      Creating...
                    </>
                  ) : (
                    'Create Process'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};
