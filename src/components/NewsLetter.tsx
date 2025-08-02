import React from "react";
import { Form, Button, InputGroup } from "react-bootstrap";

function Newsletter() {
  return (
    <section aria-labelledby="newsletter-heading">
      {/* Desktop Version */}
      <div
        className="bg-dark text-white container d-flex justify-content-between align-items-center gap-2 p-4 rounded shadow position-absolute top-0 start-50 translate-middle-x z-2 d-none d-md-flex"
        style={{ marginTop: "-5em" }}
      >
        <div className="text-uppercase fs-5 fw-bold">
          <p id="newsletter-heading" className="mb-2">
            Subscribe to our Newsletter
          </p>
          <p className="mb-2 text-light">
            Stay updated with our latest news and offers.
          </p>
        </div>

        <Form role="form" aria-labelledby="newsletter-heading">
          <InputGroup>
            <InputGroup.Text id="email-label">
              <i className="bi bi-envelope" aria-hidden="true"></i>
            </InputGroup.Text>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              aria-label="Email address to subscribe"
              aria-describedby="email-label"
            />
          </InputGroup>
          <Button
            type="submit"
            variant="light"
            className="fw-bold rounded-pill mt-2 w-100"
            aria-label="Subscribe to newsletter"
          >
            Subscribe
          </Button>
        </Form>
      </div>

      {/* Mobile Version */}
      <div className="bg-dark text-white p-4 d-block d-md-none">
        <h4 id="newsletter-heading-mobile" className="mb-2">
          Subscribe to our Newsletter
        </h4>
        <p className="mb-3 text-light">
          Stay updated with our latest news and offers.
        </p>
        <Form role="form" aria-labelledby="newsletter-heading-mobile">
          <InputGroup className="mb-2">
            <InputGroup.Text id="mobile-email-label">
              <i className="bi bi-envelope" aria-hidden="true"></i>
            </InputGroup.Text>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              aria-label="Email address to subscribe"
              aria-describedby="mobile-email-label"
            />
          </InputGroup>
          <Button
            type="submit"
            variant="light"
            className="fw-bold w-100 rounded-pill"
            aria-label="Subscribe to newsletter"
          >
            Subscribe
          </Button>
        </Form>
      </div>
    </section>
  );
}

export default Newsletter;
