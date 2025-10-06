import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Spinner, Badge, Navbar, Nav, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useDocuments } from '../hooks/useDocuments.js';
import { Button } from '../components/ui/Button.js';
import { UserProfile } from '../components/user/UserProfile.js';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { documents, loading, getAllDocuments, getDocumentsByOwner } = useDocuments();
  const [stats, setStats] = useState({
    totalDocuments: 0,
    draftDocuments: 0,
    publishedDocuments: 0,
  });

  useEffect(() => {
    if (user) {
      loadUserDocuments();
    }
  }, [user]);

  useEffect(() => {
    calculateStats();
  }, [documents]);

  const loadUserDocuments = async () => {
    try {
      if (user.isAdmin()) {
        await getAllDocuments();
      } else {
        await getDocumentsByOwner();
      }
    } catch (error) {
      console.error('Failed to load documents:', error);
    }
  };

  const calculateStats = () => {
    setStats({
      totalDocuments: documents.length,
      draftDocuments: documents.filter(doc => doc.isDraft()).length,
      publishedDocuments: documents.filter(doc => doc.isPublished()).length,
    });
  };

  const handleLogout = () => {
    logout();
  };

  const handleCreateProcess = () => {
    navigate('/process/create');
  };

  const handleViewDetails = (docId) => {
    navigate(`/process/${docId}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStateBadgeVariant = (state) => {
    switch (state) {
      case 'RECIBIDO':
        return 'primary';
      case 'EN_VALIDACION':
        return 'warning';
      case 'EMITIDO':
        return 'success';
      default:
        return 'secondary';
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-vh-100 bg-light">
      <Navbar bg="white" className="shadow-sm">
        <Container>
          <Navbar.Brand>
            <h1 className="h3 mb-0 fw-bold">Dashboard</h1>
          </Navbar.Brand>
          <Nav className="ms-auto d-flex gap-2">
            <Button variant="primary" onClick={handleCreateProcess}>
              Create New Process
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Container>
      </Navbar>

      <Container className="py-4">
        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Document Statistics</h5>
              </Card.Header>
              <Card.Body>
                {loading ? (
                  <div className="d-flex align-items-center justify-content-center py-4">
                    <Spinner animation="border" role="status" className="me-2">
                      <span className="visually-hidden">Loading...</span>
                    </Spinner>
                    <span>Loading documents...</span>
                  </div>
                ) : (
                  <Row>
                    <Col md={4}>
                      <div className="bg-primary bg-opacity-10 p-3 rounded text-center">
                        <div className="h2 fw-bold text-primary mb-0">
                          {stats.totalDocuments}
                        </div>
                        <div className="small text-primary">Total Documents</div>
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="bg-warning bg-opacity-10 p-3 rounded text-center">
                        <div className="h2 fw-bold text-warning mb-0">
                          {stats.draftDocuments}
                        </div>
                        <div className="small text-warning">Drafts</div>
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="bg-success bg-opacity-10 p-3 rounded text-center">
                        <div className="h2 fw-bold text-success mb-0">
                          {stats.publishedDocuments}
                        </div>
                        <div className="small text-success">Published</div>
                      </div>
                    </Col>
                  </Row>
                )}
              </Card.Body>
            </Card>

            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Recent Documents</h5>
                <Button size="small">
                  View All
                </Button>
              </Card.Header>
              <Card.Body>
                {loading ? (
                  <div className="d-flex align-items-center justify-content-center py-4">
                    <Spinner animation="border" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </Spinner>
                  </div>
                ) : documents.length === 0 ? (
                  <div className="text-center py-4 text-muted">
                    No documents found. Create your first document!
                  </div>
                ) : (
                  <Table responsive hover>
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Created At</th>
                        <th>State</th>
                        <th>Document</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {documents.slice(0, 5).map((doc) => (
                        <tr key={doc.id}>
                          <td>{doc.title}</td>
                          <td className="text-muted">{formatDate(doc.createdAt)}</td>
                          <td>
                            <Badge bg={getStateBadgeVariant(doc.status)}>
                              {doc.status}
                            </Badge>
                          </td>
                          <td>
                            {doc.generatedPdf ? (
                              <a
                                href={doc.generatedPdf}
                                download
                                className="btn btn-sm btn-outline-primary"
                              >
                                Download
                              </a>
                            ) : (
                              <span className="text-muted small">Not available</span>
                            )}
                          </td>
                          <td>
                            <Button
                              size="small"
                              variant="outline"
                              onClick={() => handleViewDetails(doc.id)}
                            >
                              View Details
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <UserProfile userId={user.id} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};