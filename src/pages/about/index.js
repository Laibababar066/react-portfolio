import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, ProgressBar, Card } from "react-bootstrap";
import { dataabout, meta, skills, services } from "../../content_option";

export const About = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> About | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>
        
        {/* Hero Section */}
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="10" className="mx-auto text-center">
            <h1 className="display-4 mb-4">About Me</h1>
            <hr className="t_border my-4 mx-auto" />
          </Col>
        </Row>

        {/* About Description */}
        <Row className="sec_sp">
          <Col lg="8" className="mx-auto">
            <div className="about-description">
              <p className="lead">
                I'm a 5th semester Software Engineering student passionate about building 
                practical solutions with code. I enjoy working with React to create user-friendly 
                interfaces and Java for robust backend systems.
              </p>
              <p>
                My focus is on writing clean, maintainable code and understanding how different 
                technologies work together. I'm constantly learning new tools and techniques to 
                improve my skills and build better applications.
              </p>
            </div>
          </Col>
        </Row>

        {/* Skills Section */}
        <Row className="sec_sp">
          <Col lg="12">
            <h2 className="section-title text-center mb-5">Technical Skills</h2>
            
            {/* Programming Languages */}
            <div className="skill-category mb-5">
              <h3 className="service__title">Programming Languages</h3>
              <Row>
                <Col md={6}>
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Java</span>
                      <span className="progress-value">80%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '85%'}}></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>JavaScript</span>
                      <span className="progress-value">80%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '80%'}}></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>C++</span>
                      <span className="progress-value">90%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '75%'}}></div>
                    </div>
                  </div>
                </Col>
                
                <Col md={6}>
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>React</span>
                      <span className="progress-value">60%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '70%'}}></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>8086 Assembly</span>
                      <span className="progress-value">60%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '65%'}}></div>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* Tools & Technologies */}
            <div className="skill-category mb-5">
              <h3 className="service__title">Tools & Technologies</h3>
              <Row>
                <Col md={6}>
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Bootstrap</span>
                      <span className="progress-value">80%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '80%'}}></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Android Studio</span>
                      <span className="progress-value">65%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '75%'}}></div>
                    </div>
                  </div>
                </Col>
                
                <Col md={6}>
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Canva</span>
                      <span className="progress-value">85%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '85%'}}></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Adobe Creative Suite</span>
                      <span className="progress-value">60%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '70%'}}></div>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* Engineering Concepts */}
            <div className="skill-category">
              <h3 className="service__title">Engineering Concepts</h3>
              <Row>
                <Col md={6}>
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Software Quality Engineering</span>
                      <span className="progress-value">80%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '80%'}}></div>
                    </div>
                  </div>
                </Col>
                
                <Col md={6}>
                  <div className="progress-container">
                    <div className="progress-title">
                      <span>Design Patterns</span>
                      <span className="progress-value">75%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{width: '75%'}}></div>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>

        {/* Skills Bullets Section */}
        <Row className="sec_sp">
          <Col lg="12">
            <h2 className="section-title text-center mb-5">Technologies I Work With</h2>
            <div className="skills-bullets">
              <div className="skill-category">
                <h4>Programming Languages</h4>
                <ul className="skills-list">
                  <li>Java</li>
                  <li>JavaScript</li>
                  <li>C++</li>
                  <li>8086 Assembly</li>
                  <li>React</li>
                </ul>
              </div>
              
              <div className="skill-category">
                <h4>Tools & Technologies</h4>
                <ul className="skills-list">
                  <li>Bootstrap</li>
                  <li>Android Studio</li>
                  <li>Canva</li>
                  <li>Adobe Creative Suite</li>
                </ul>
              </div>
              
              <div className="skill-category">
                <h4>Engineering Concepts</h4>
                <ul className="skills-list">
                  <li>Software Quality Engineering</li>
                  <li>Design Patterns</li>
                </ul>
              </div>
            </div>
          </Col>
        </Row>

        {/* Services Section */}
        <Row className="sec_sp">
          <Col lg="12">
            <h2 className="section-title text-center mb-5">What I Do</h2>
            <Row>
              <Col lg={4} className="mb-4">
                <Card className="skill-card h-100">
                  <Card.Body>
                    <Card.Title>Frontend Development</Card.Title>
                    <Card.Text>
                      Building responsive and interactive user interfaces using React, 
                      JavaScript, and modern CSS frameworks.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col lg={4} className="mb-4">
                <Card className="skill-card h-100">
                  <Card.Body>
                    <Card.Title>Mobile Development</Card.Title>
                    <Card.Text>
                      Creating Android applications with Java and Android Studio, 
                      focusing on user experience and performance.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col lg={4} className="mb-4">
                <Card className="skill-card h-100">
                  <Card.Body>
                    <Card.Title>UI/UX Design</Card.Title>
                    <Card.Text>
                      Designing visually appealing interfaces using Canva and Adobe 
                      tools with focus on user-centered design principles.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>

      </Container>
    </HelmetProvider>
  );
};