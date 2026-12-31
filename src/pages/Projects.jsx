import { Routes, Route, useParams, Navigate } from "react-router-dom";
import Project from "../components/Project";
import projects from "../data/projects";

function Projects() {
    const { id } = useParams();
    const project = projects.find((project)=>project.id === id);
    if (!project) {
        return <Navigate to="/" replace />
    }
    return <Project name={ project.name } introduction={ project.introduction } stack={ project.stack } images={ project.images } features={ project.features } process={ project.process } architecture={ project.architecture } challenges={ project.challenges } link={ project.link }></Project>
}

export default Projects;