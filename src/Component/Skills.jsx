import React from "react";
import {FaCode, FaPaintBrush, FaReact, FaWordpress, FaDatabase} from 'react-icons/fa'


function Skills(){
    const skills=[
    { icon: <FaCode />, name: "HTML, CSS, JavaScript" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <FaWordpress />, name: "WordPress & Elementor" },
    { icon: <FaPaintBrush />, name: "UI/UX Design" },
    { icon: <FaDatabase />, name: "MySQL & Firebase" },
    ]

    return(
        <div className="skillscard">
            {skills.map((skill, index)=>(
                <div key={index} className="skill-item">
                    <i>{skill.icon}</i>
                    <p>{skill.name}</p>
                </div>
            ))}
        </div>
    )
    
}

export default Skills
