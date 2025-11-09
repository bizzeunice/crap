import React, { Component, useEffect } from "react";
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import Statcard from "../Component/Stat";
import ProjectCard from "../Component/Card";
import Skills from "../Component/Skills";
import ConForm from "../Component/Contact";
import "../Component/Skills.css";
import "../Component/Stat.css";
import "../Component/Card.css";
import "../Component/Contact.css";
import projects from "../assets/projects.json";
import euniceImg from "../assets/eunice.jpg";
import eunImg from "../assets/eun.jpg";
import "./Home.css";
import "../animations.css";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaPinterest,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

function Home() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
      revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check on initial load
    
    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);

  // Resolve project image URLs for production builds
  const resolvedProjects = projects.map((project) => ({
    ...project,
    image: new URL(`../assets/${project.image}`, import.meta.url).href,
  }));

  return (
    <div className="main">
      <Header />
      <main>
        <section className="Hero reveal animate-fadeInUp">
          <div className="mycontainer">
            <div className="herotxt reveal animate-fadeInLeft">
              <h1 className="reveal animate-fadeInLeft animate-delay-200">
                Hi, I'm <span className="highlight">Eunice Osagie</span>
              </h1>
              <h3 className="reveal animate-fadeInLeft animate-delay-300">A Digital Creator & Tech Educator</h3>
              <p className="reveal animate-fadeInLeft animate-delay-400">
                I help women and young minds build creativity, confidence, and
                income through tech and design.
              </p>
              <div className="herobtn reveal animate-fadeInUp animate-delay-500">
                <button className="btn1 hover-lift">View my Work</button>
                <button className="btn2 hover-lift">Hire Me</button>
              </div>
            </div>
            <div className="heroimg reveal animate-fadeInRight">
              <img src={euniceImg} alt="Eunice Osagie" className="animate-float" />
            </div>
          </div>
        </section>
        <section className="ScrollMar reveal animate-slideInUp">
          <marquee behavior="" direction="left">
            <div className="mark">
              <span className="animate-pulse">Content Creator</span>
              <span className="animate-pulse animate-delay-200">Tech Educator</span>
              <span className="animate-pulse animate-delay-400">Designer</span>
              <span className="animate-pulse animate-delay-600">Web Developer</span>
            </div>
          </marquee>
        </section>
        <section className="about reveal animate-fadeInUp" id="about">
          <div className="fas reveal animate-fadeInUp animate-delay-200">
            <h1>About Me</h1>
            <hr />
          </div>
          <div className="mycontainer">
            <div className="aboutimg reveal animate-fadeInLeft">
              <img src={eunImg} alt="" className="hover-scale" />
            </div>
            <div className="abouttxt reveal animate-fadeInRight">
              <p className="reveal animate-fadeInRight animate-delay-300">
                I'm a passionate digital creator and tech educator with over 5
                years of experience in the industry. My journey in tech began
                during my university years, and since then, I've dedicated
                myself to helping others, especially women, discover the power
                of technology.
              </p>
              <p className="reveal animate-fadeInRight animate-delay-400">
                My mission is to bridge the gender gap in tech by providing
                accessible education and resources that empower women to build
                successful careers in technology.
              </p>

              <div className="featureall reveal animate-fadeInUp animate-delay-500">
                <div className="feature hover-lift">Faith</div>
                <div className="feature hover-lift">Growth</div>
                <div className="feature hover-lift">Creativity</div>
                <div className="feature hover-lift">Empowerment</div>
              </div>
              <div className="statall reveal animate-fadeInUp animate-delay-600">
                <Statcard value="5+" label="Years of Experience" />
                <Statcard value="20+" label="Projects Completed" />
                <Statcard value="10+" label="Clients Satisfied" />
              </div>
            </div>
          </div>
        </section>
        <section className="project reveal animate-fadeInUp" id="project">
          <div className="fas reveal animate-fadeInUp animate-delay-200">
            <h1>Projects</h1>
            <hr />
          </div>
          <div className="projectgrid">
            {resolvedProjects.map((project, index) => (
              <div key={index} className={`reveal animate-zoomIn animate-delay-${(index + 1) * 100}`}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        </section>
        <section className="myskills reveal animate-fadeInUp" id="skills">
          <div className="fas reveal animate-fadeInUp animate-delay-200">
            <h1>My Skills</h1>
            <hr />
          </div>
          <div className="skillgrid reveal animate-fadeInUp animate-delay-300">
            <Skills></Skills>
          </div>

          <div className="myapproach reveal animate-fadeInUp animate-delay-400">
            <h2 className="animate-glow">My Approach</h2>
            <p>Clean Code, Creative Design, Meaningful Impact.</p>
          </div>
        </section>
        <section className="reveal animate-fadeInUp">
          <div className="mycontainer">
            <div className="fas reveal animate-fadeInUp animate-delay-200">
              <h1>Let's Connect</h1>
              <hr />
              <p className="reveal animate-fadeInUp animate-delay-300">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>
              <div className="iconblock reveal animate-fadeInUp animate-delay-400">
                <span className="hover-scale">
                  <a href="https://www.pinterest.com/SheinstagesHQ/">
                    <FaFacebookF />
                  </a>
                </span>
                <span className="hover-scale">
                  <a href="https://www.linkedin.com/in/eunice-osagie-09296223a/">
                    <FaLinkedinIn />
                  </a>
                </span>
                <span className="hover-scale">
                  <a href="https://www.pinterest.com/SheinstagesHQ/">
                    <FaPinterest />
                  </a>
                </span>
                <span className="hover-scale">
                  <a href="https://www.instagram.com/sheinstageshq?igsh=ejZvcGcwcGdwZDZ5">
                    <FaInstagram />
                  </a>
                </span>
                <span className="hover-scale">
                  <a href="https://www.tiktok.com/@euniceosagie">
                    <FaTiktok />
                  </a>
                </span>
              </div>
            </div>
            <div className="contform reveal animate-fadeInUp animate-delay-500">
              <ConForm></ConForm>
            </div>
          </div>
        </section>

        <div className="whatsapp reveal animate-zoomIn animate-delay-800">
          <a href="https://wa.me/+2348132003406" target="_blank" rel="noopener noreferrer">
            <span className="whaticon animate-bounce">
              <FaWhatsapp className="animate-pulse" />
            </span>
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default Home;
