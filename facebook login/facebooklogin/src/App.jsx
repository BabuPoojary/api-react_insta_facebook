import { Button, Form } from 'react-bootstrap';
import './App.css';

function App() {
  return (
    // <div className="facebook-container">
      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="logo">facebook</h1>
          <p className="tagline">Facebook helps you connect and share with the people in your life.</p>
        </div>

        <div className="login-section">
          <div className="login-box">
            <Form>
              <Form.Control type="text" placeholder="Email address or phone number" className="form-input" />
              <Form.Control type="password" placeholder="Password" className="form-input" />
              <Button variant="primary" type="submit" className="login-button">
                Log in
              </Button>
              <div className="links">
                <a href="#" className="forgot-password">Forgotten password?</a>
                <div className="divider"></div>
                <Button variant="success" className="create-account">
                  Create new account
                </Button>
              </div>
            </Form>
          </div>
          <div className="create-page">
            <a href="#" className="page-link">
              <strong>Create a Page</strong> for a celebrity, brand or business.
            </a>
          </div>
        </div>
      </div>
    // </div>
  );
}

export default App;