import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Alert } from 'react-bootstrap';
import { useAuthActions } from '../hooks/useAuth.js';
import { Button } from '../components/ui/Button.js';
import { Input } from '../components/ui/Input.js';

export const LoginPage = ({ onShowRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuthActions();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await login(username, password);
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="shadow">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <h2 className="h3 fw-bold mb-2">Sign in to your account</h2>
                  <p className="text-muted">Welcome to Docu Track</p>
                </div>
                
                <Form onSubmit={handleSubmit}>
                  <Input
                    label="Username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    required
                    disabled={loading}
                  />
                  
                  <Input
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    disabled={loading}
                  />

                  {error && (
                    <Alert variant="danger" className="mb-3">
                      {error}
                    </Alert>
                  )}

                  <div className="d-grid">
                    <Button
                      type="submit"
                      loading={loading}
                      disabled={!username || !password}
                    >
                      Sign in
                    </Button>
                  </div>
                </Form>
                
                <div className="text-center mt-3">
                  <p className="text-muted mb-0">
                    Don't have an account?{' '}
                    <Button 
                      variant="link" 
                      className="p-0 text-decoration-none" 
                      onClick={onShowRegister}
                      disabled={loading}
                    >
                      Create one here
                    </Button>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};