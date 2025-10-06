import React, { useState, useEffect } from 'react';
import { Card, Spinner, Alert, Badge, Row, Col } from 'react-bootstrap';
import { useUsers } from '../../hooks/useUsers.js';

export const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const { getUser, loading, error } = useUsers();

  useEffect(() => {
    if (userId) {
      loadUser();
    }
  }, [userId]);

  const loadUser = async () => {
    try {
      const userData = await getUser(userId);
      setUser(userData);
    } catch (err) {
      console.error('Failed to load user:', err);
    }
  };

  if (loading) {
    return (
      <Card className="p-4">
        <div className="d-flex align-items-center justify-content-center">
          <Spinner animation="border" role="status" className="me-2">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <span>Loading user...</span>
        </div>
      </Card>
    );
  }
  
  if (error) {
    return (
      <Alert variant="danger">
        <strong>Error:</strong> {error}
      </Alert>
    );
  }
  
  if (!user) {
    return (
      <Alert variant="warning">
        User not found
      </Alert>
    );
  }

  return (
    <Card>
      <Card.Body>
        <div className="d-flex align-items-center mb-4">
          <div 
            className="bg-primary rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
            style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}
          >
            {user.getDisplayName().charAt(0).toUpperCase()}
          </div>
          <div className="ms-3">
            <h5 className="mb-0">{user.getDisplayName()}</h5>
            <p className="text-muted mb-0">{user.email}</p>
          </div>
        </div>
        
        <Row>
          <Col sm={6}>
            <dt className="small text-muted">Role</dt>
            <dd className="mb-3">
              <Badge 
                bg={user.role === 'ADMIN' ? 'primary' : 'secondary'}
                className="me-2"
              >
                {user.role}
              </Badge>
              {user.isAdmin() && (
                <Badge bg="warning" text="dark">
                  Admin
                </Badge>
              )}
            </dd>
          </Col>
          <Col sm={6}>
            <dt className="small text-muted">User ID</dt>
            <dd className="mb-3 small">{user.id}</dd>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};