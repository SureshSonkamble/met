import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          {/* Logo + About */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase">YourCompany</h5>
            <p className="small">
              We provide high-quality coding tutorials and training programs
              to help you learn and grow in software development.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h6 className="text-uppercase fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>
              <li><a href="/courses" className="text-light text-decoration-none">Courses</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase fw-bold mb-3">Resources</h6>
            <ul className="list-unstyled">
              <li><a href="/blog" className="text-light text-decoration-none">Blog</a></li>
              <li><a href="/faq" className="text-light text-decoration-none">FAQs</a></li>
              <li><a href="/support" className="text-light text-decoration-none">Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase fw-bold mb-3">Contact</h6>
            <p className="mb-1">📍 123 Coding Street, Tech City</p>
            <p className="mb-1">📞 +91 98765 43210</p>
            <p className="mb-1">📧 support@yourcompany.com</p>
            <div className="mt-3">
              <a href="#" className="text-light me-3"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light me-3"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-light me-3"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-light"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="text-center border-top border-secondary pt-3 mt-3">
          <p className="mb-0 small">
            © {new Date().getFullYear()} YourCompany. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
