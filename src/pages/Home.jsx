import { Link } from "react-router-dom";
import Button from "../components/Button";

const SkillsHome = ["Front-end engineering", "HTML5", "CSS3", "JavaScript", "React", "Node.js", "Stripe", "JSON"]

const Skills = [
    { projectName: "Glenmalter", imgSource: "images/glenmalter.png" ,skills: ["Front-end engineering", "HTML5", "CSS3", "JavaScript", "React", "Node.js", "Stripe", "JSON"]}
];

function Home() {

    return (

        <>
        <div id="homeContent">
            <div id="homeInfo">
                <h1>Creative Developer & Designer</h1>
                <p>Developing and designing things for the web since 2017. Currently available full-time and looking for new job opportunities.</p>
                <div id="homeSkills">
                    {SkillsHome.map((skill)=> (
                        <h2>{skill}</h2>
                    ))}
                </div>
                <div id="homeCta">
                    <button><a href="#projectsMain">View my work</a><img src="/images/arrow.png" /></button>
                    <a href="https://github.com/christianiwanejko1-art" target="_blank"><img class="icon" src="/images/git.png"/></a>
                    <a href="https://uk.linkedin.com/in/christian-iwanejko-0aab181ab" target="_blank"><img class="icon" src="/images/linkedin.png"/></a>      
                </div>
            </div>
        <div id="homeAbout">
            <div id="homeDetails">
                <div id="homeLocation">
                    <div id="homeImg"></div>
                    <p>Christian Iwanejko</p>
                    <p>Based in United Kingdom</p>
                </div>
                <div id="homeInner">
                    <p id="homeIntro">I am Christian Iwanejko, born in Nottingham, United Kingdom. I have achieved 2:2 for my bachelors in Computing and have a background in graphic design. I have covered HTML, CSS and JavaScript over the courses both at University and self-study.</p>
                    <div id="homeExperience">
                        <div class="homeExperienceItem">
                            <p>Experience</p>
                            <p>2+ Years</p>
                        </div>
                        <div class="homeExperienceItem">
                            <p>Selected Clients</p>
                            <p>Glenmalter, rave.gg</p>
                        </div>
                        <div class="homeExperienceItem">
                            <p>Focus</p>
                            <p>Web - Product</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        </div>

    <div id="projectsMain">
        <h1>Featured projects</h1>
        <div id="projectsInner">
            <div class="project">
                <div class="projectImgContainer">  
                    <Link to="projects/glenmalter">
                    <div class="projectImg" id="project1"></div>
                    </Link>
                </div>
                <h2 class="projectTitle">Glenmalter</h2>
                <div class="projectSkills">
                    <h2>HTML5</h2>
                    <h2>CSS</h2>
                    <h2>JavaScript</h2>
                    <h2>Stripe</h2>
                </div>
                <p>An online storefront with shopping cart and payment integration.</p>
                <Button text="View Glenmalter App" link="/projects/glenmalter"></Button>
            </div>
            <div class="project">
                <div class="projectImgContainer">
                    <Link to="projects/ravegg">
                    <div class="projectImg" id="project2"></div>
                    </Link>
                </div>
                <h2 class="projectTitle">Rave.gg</h2>
                <div class="projectSkills">
                    <h2>React</h2>
                    <h2>Node.js</h2>
                    <h2>Supabase</h2>
                    <h2>Express</h2>
                    <h2>Google Cloud</h2>
                </div>
                <p>A full-stack analytics platform featuring automated data collection, battle statistics and interactive data visualisation.</p>
                <Link to="projects/ravegg">
                    <Button text="View Rave.gg App" link="/projects/ravegg"></Button>
                </Link>
            </div>
        </div>
    </div>
    </>
    
    )
}

export default Home;