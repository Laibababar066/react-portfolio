import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, Card } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="Portfolio-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8" className="text-center mx-auto">
            <h1 className="display-4 mb-4">My Projects</h1>
            <hr className="t_border my-4 mx-auto" />
          </Col>
        </Row>
        <Row className="justify-content-center">
          {dataportfolio.map((data, i) => {
            return (
              <Col key={i} xs={12} lg={10} xl={8} className="mb-5">
                <Card className="project_card mx-auto">
                  <Row className="g-0 h-100">
                    <Col md={5}>
                      <div className="card_img_container h-100">
                        <Card.Img 
                          src={data.img} 
                          alt={data.title || "Project"} 
                          className="h-100"
                        />
                      </div>
                    </Col>
                    <Col md={7}>
                      <Card.Body className="d-flex flex-column h-100 p-4">
                        <Card.Title className="project_title">
                          {data.title || `Project ${i + 1}`}
                        </Card.Title>
                        <Card.Text className="project_description flex-grow-1">
                          {data.description}
                        </Card.Text>
                        <div className="project_tech">
                          {data.technologies && (
                            <small className="text-muted">
                              <strong>Technologies:</strong> {data.technologies}
                            </small>
                          )}
                        </div>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </HelmetProvider>
  );
};