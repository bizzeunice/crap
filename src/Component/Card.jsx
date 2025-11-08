import React,{ Component } from "react";




function ProjectCard({image, title, description, tags, link }){
    return(
        <>
        <div className="projectcard">
            <div className="cardimg">
                <img src={image} alt={title} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="tags">
                {tags.map((tag, index)=>{
                    return(
                        <span key={index} className="tag">{tag}</span>
                    )
                })}

                <a href={link} target="_blank" rel="noopener noreferrer"><button className="viewbtn">View Project</button></a>
            </div>
        </div>
        </>
    )
     

}


export default  ProjectCard