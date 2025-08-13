// import { Button, Form } from 'react-bootstrap';
// import './App.css';
// // import instagramLogo from './instagram-logo.png'; // You'll need to add this image

// function App() {
//   return (
//     <div className="instagram-container">
//       <div className="login-box">
//         <div className="logo-container">
//           <h1 className="text-logo">Instagram</h1>
//         </div>
        
//         <Form className="login-form">
//           <Form.Control 
//             type="text" 
//             placeholder="Phone number, username, or email" 
//             className="form-input"
//           />
//           <Form.Control 
//             type="password" 
//             placeholder="Password" 
//             className="form-input"
//           />
          
//           <Button variant="primary" className="login-button">
//             Log in
//           </Button>
          
//           <div className="divider">
//             <span className="divider-line"></span>
//             <span className="divider-text">OR</span>
//             <span className="divider-line"></span>
//           </div>
          
//           <div className="facebook-login">
//             <i className="bi bi-facebook"></i>
//             <span>Log in with Facebook</span>
//           </div>
          
//           <a href="#" className="forgot-password">Forgot password?</a>
//         </Form>
//       </div>
      
//       <div className="signup-box">
//         <p>Don't have an account? <a href="#" className="signup-link">Sign up</a></p>
//       </div>
      
//       <div className="footer">
//         <div className="meta-links">
//           <a href="#">Meta</a>
//           <a href="#">About</a>
//           <a href="#">Blog</a>
//           <a href="#">Jobs</a>
//           <a href="#">Help</a>
//           <a href="#">API</a>
//           <a href="#">Privacy</a>
//           <a href="#">Terms</a>
//           <a href="#">Locations</a>
//           <a href="#">Instagram Live</a>
//           <a href="#">Meta AI</a>
//           <a href="#">Meta AI Articles</a>
//           <a href="#">Threads</a>
//           <a href="#">Contact Uploading & New Users</a>
//           <a href="#">Meta Verified</a>
//         </div>
        
//         <div className="language-selector">
//           <select className="language-dropdown">
//             <option>English</option>
//             <option>Español</option>
//             <option>Français</option>
//             <option>中文</option>
//           </select>
//         </div>
        
//         <div className="copyright">
//           © 2025 Instagram from Meta
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


import { Button, Form } from 'react-bootstrap';
import './App.css';

function App() {
  return (
    <div className="instagram-wrapper">
      <div className="instagram-container">
        <div className="login-box">
          <h1 className="instagram-logo">Instagram</h1>
          
          <Form className="login-form">
            <Form.Control 
              type="text" 
              placeholder="Phone number, username, or email" 
              className="form-input"
            />
            <Form.Control 
              type="password" 
              placeholder="Password" 
              className="form-input"
            />
            
            <Button className="login-btn">
              Log in
            </Button>
            
            <div className="divider">
              <div className="line"></div>
              <span>OR</span>
              <div className="line"></div>
            </div>
            
            <div className="facebook-login">
              <span className="fb-icon">f</span>
              <span>Log in with Facebook</span>
            </div>
            
            <a href="#" className="forgot-password">Forgot password?</a>
          </Form>
        </div>
        
        <div className="signup-box">
          <p>Don't have an account? <a href="#">Sign up</a></p>
        </div>
        
        <div className="app-download">
          <p>Get the app.</p>
          <div className="app-buttons">
            <div className="app-store-btn"></div>
            <div className="play-store-btn"></div>
          </div>
        </div>
        
        <div className="footer">
          <div className="footer-links">
            <a href="#">Meta</a>
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Jobs</a>
            <a href="#">Help</a>
            <a href="#">API</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Locations</a>
            <a href="#">Instagram Lite</a>
            <a href="#">Threads</a>
            <a href="#">Contact Uploading & Non-Users</a>
            <a href="#">Meta Verified</a>
          </div>
          
          <div className="language-copyright">
            <select>
              <option>English</option>
              <option>Español</option>
              <option>Français</option>
            </select>
            <span>© 2025 Instagram from Meta</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;