import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Alert } from 'react-bootstrap';
import { useRegister } from '../hooks/useRegister.js';
import { useAuthActions } from '../hooks/useAuth.js';
import { Button } from '../components/ui/Button.js';
import { Input } from '../components/ui/Input.js';

export const RegisterPage = ({ onBackToLogin, onRegistrationSuccess }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password1: '',
    password2: ''
  });
  
  const { register, loading, error, success } = useRegister();
  const { login } = useAuthActions();

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const result = await register(
        formData.username,
        formData.email,
        formData.password1,
        formData.password2
      );
      
      // Check if auto-login should happen (tokens returned)
      if (result.autoLogin && result.user && result.token) {
        console.log('Auto-login after registration');
        // Auto-login the user
        await login(result.user, result.token, result.refreshToken);
        
        // Call success callback - this should redirect to dashboard
        if (onRegistrationSuccess) {
          onRegistrationSuccess();
        }
      } else {
        // Registration successful but no auto-login
        // User will see success message and can click to go to login
      }
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  const isFormValid = () => {
    return (
      formData.username.trim() &&
      formData.email.trim() &&
      formData.password1.trim() &&
      formData.password2.trim()
    );
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="shadow">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <h2 className="h3 fw-bold mb-2">Create your account</h2>
                  <p className="text-muted">Join Docu Track today</p>
                </div>
                
                {success && (
                  <Alert variant="success" className="mb-3">
                    <div className="d-flex flex-column align-items-center text-center">
                      <div className="mb-2">
                        <i className="bi bi-check-circle-fill" style={{ fontSize: '2rem' }}></i>
                      </div>
                      <div>
                        <strong>Registration successful!</strong>
                        <p className="mb-2">Your account has been created successfully.</p>
                        <Button 
                          variant="outline" 
                          size="small" 
                          onClick={onBackToLogin}
                        >
                          Go to Login
                        </Button>
                      </div>
                    </div>
                  </Alert>
                )}
                
                {!success && (
                  <Form onSubmit={handleSubmit}>
                    <Input
                      label="Username"
                      type="text"
                      value={formData.username}
                      onChange={handleInputChange('username')}
                      placeholder="Enter your username"
                      required
                      disabled={loading}
                    />
                    
                    <Input
                      label="Email address"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      placeholder="Enter your email"
                      required
                      disabled={loading}
                    />
                    
                    <Input
                      label="Password"
                      type="password"
                      value={formData.password1}
                      onChange={handleInputChange('password1')}
                      placeholder="Enter your password"
                      required
                      disabled={loading}
                    />
                    
                    <Input
                      label="Confirm Password"
                      type="password"
                      value={formData.password2}
                      onChange={handleInputChange('password2')}
                      placeholder="Confirm your password"
                      required
                      disabled={loading}
                    />

                    {error && (
                      <Alert variant="danger" className="mb-3">
                        {error}
                      </Alert>
                    )}

                    <div className="d-grid mb-3">
                      <Button
                        type="submit"
                        loading={loading}
                        disabled={!isFormValid()}
                      >
                        Create Account
                      </Button>
                    </div>
                  </Form>
                )}
                
                <div className="text-center">
                  <p className="text-muted mb-0">
                    Already have an account?{' '}
                    <Button 
                      variant="link" 
                      className="p-0 text-decoration-none" 
                      onClick={onBackToLogin}
                      disabled={loading}
                    >
                      Sign in here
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