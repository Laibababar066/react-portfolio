import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap"; // ADD THIS IMPORT

export const Home = () => {
  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title> {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <div className="intro_sec d-block d-lg-flex align-items-center ">
          <div
            className="h_bg-image order-1 order-lg-2 h-100 "
            style={{ backgroundImage: `url(${introdata.your_img_url})` }}
          ></div>
          <div className="text order-2 order-lg-1 h-100 d-lg-flex justify-content-center">
            <div className="align-self-center ">
              <div className="intro mx-auto">
                <h2 className="mb-1x">{introdata.title}</h2>
                <h1 className="fluidz-48 mb-1x">
                  <Typewriter
                    options={{
                      strings: [
                        introdata.animated.first,
                        introdata.animated.second,
                        introdata.animated.third,
                      ],
                      autoStart: true,
                      loop: true,
                      deleteSpeed: 10,
                    }}
                  />
                </h1>
                <p className="mb-1x">{introdata.description}</p>
                <div className="intro_btn-action pb-5">
                  <Link to="/portfolio" className="text_2">
                    <div id="button_p" className="ac_btn btn ">
                      My Portfolio
                      <div className="ring one"></div>
                      <div className="ring two"></div>
                      <div className="ring three"></div>
                    </div>
                  </Link>
                  <Link to="/contact">
                    <div id="button_h" className="ac_btn btn">
                      Contact Me
                      <div className="ring one"></div>
                      <div className="ring two"></div>
                      <div className="ring three"></div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BLOGS SECTION - ADDED INSIDE THE RETURN */}
        <div className="blogs-section mt-5 pt-5">
          <Container>
            <Row className="mb-5">
              <Col lg="8" className="text-center mx-auto">
                <h2 className="display-5 mb-4">My Latest Blogs</h2>
                <hr className="t_border my-4 mx-auto" />
                <p className="lead">Sharing my learning journey and technical insights</p>
              </Col>
            </Row>
            <Row className="justify-content-center">
              {[
                {
                  title: "The Story of SOLID",
                  description: "Mastering the SOLID Principles: A Step-by-Step Approach...",
                  date: "2024-01-15",
                  readTime: "5 min read", 
                  link: "https://the-story-of-solid.hashnode.dev/",
                  image: require("../../assets/images/p5.jpg"),
                },
                {
                  title: "Reduce Conflicts Between Stakeholders", 
                  description: "Bridging Stakeholder Gaps: Strategies for Software Quality Engineers...",
                  date: "2024-01-10",
                  readTime: "8 min read",
                  link: "https://yourusername.hashnode.dev/your-blog-post-url-2", 
                  image: "https://picsum.photos/400/250"
                },
                {
                  title: "Observer Design Pattern", 
                  description: "Bridging Stakeholder Gaps: Strategies for Software Quality Engineers...",
                  date: "Coming Soon",
                  readTime: "....",
                  link: "https://the-observer-design-pattern.hashnode.dev/", 
                  image: require("../../assets/images/p7.jpg"),
                },
                 {
                  title: "MVC Design Pattern", 
                  description: "The pattern which gives structure to code...",
                  date: "Coming Soon",
                  readTime: "....",
                  link: "https://mvc-design-pattern.hashnode.dev/", 
                  image: require("../../assets/images/p8.jpeg"),
                }
              ].map((blog, i) => (
                <Col key={i} xs={12} lg={8} className="mb-4">
                  <Card className="blog_card mx-auto">
                    <Row className="g-0 h-100">
                      <Col md={4}>
                        <div className="blog_img_container h-100">
                          <Card.Img src={blog.image} alt={blog.title} className="h-100"/>
                        </div>
                      </Col>
                      <Col md={8}>
                        <Card.Body className="d-flex flex-column h-100 p-3">
                          <Card.Title className="blog_title">{blog.title}</Card.Title>
                          <div className="blog_meta mb-2">
                            <small className="text-muted">{blog.date} • {blog.readTime}</small>
                          </div>
                          <Card.Text className="blog_description flex-grow-1">
                            {blog.description}
                          </Card.Text>
                          <a href={blog.link} target="_blank" rel="noopener noreferrer" className="blog_link">
                            Read on Hashnode →
                          </a>
                        </Card.Body>
                      </Col>
                    </Row>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      </section>
    </HelmetProvider>
  );
};