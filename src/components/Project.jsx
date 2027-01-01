import styled from "styled-components";
import Button from "./Button";

const ProjectContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(9,minmax(0, 1fr));
    width: min-content:
    max-width: 100%;
`

const ProjectDetails = styled.div`
    text-align: center;
    grid-column: 3 / 8;
    padding: 124px 0;

    @media (max-width: 768px) {
        grid-column: 1 / 10;
    }
`

const ProjectH2 = styled.h2`
    font-size: 40px;
    padding: 16px;
`

const ProjectP = styled.p`
    padding: 32px;
    color: #73737a;
`

const ProjectStackBtn = styled.h2`
    border: 2px solid #27272A;
    padding: 16px;
    border-radius: 16px;
    margin-right: 16px;
    width: max-content;
    margin: 8px;
`

const ProjectDetail = styled.h2`
    color: #FAFAFA;
    border: 2px solid #27272A;
    padding: 16px;
    border-radius: 124px;
    margin-right: 16px;
    width: max-content;
    margin: 0 auto;
    font-weight: lighter;
    margin-bottom: 32px;

`

const ProjectStackDiv = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 32px;
`

function ProjectStackBtns({ stack }) {
    return (
        <ProjectStackDiv>
        {stack.map((skill)=>(
            <ProjectStackBtn>{ skill }</ProjectStackBtn>
        ))}
        </ProjectStackDiv>
    )
}

const ProjectImgContainer = styled.div`
    grid-column: 2 / 9;
    display: grid;
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 16px;
    margin-bottom: 124px;

    @media (max-width: 1024px) {
        grid-column: 1 / 10;
        padding: 16px;
        grid-template-columns: repeat(2, minmax(0,1fr));
    }  

    @media (max-width: 768px) {
        grid-column: 1 / 10;
        padding: 0;
        grid-template-columns: repeat(1, minmax(0,1fr));
    }
`

const ProjectImg = styled.img`
    object-fit: cover;
    aspect-ratio: 4 / 3;
    object-position: left;
    display: block;
    width: 100%;
    border-radius: 8px;
    border: 2px solid #27272A;
`

function ProjectImages({ images }){

    return (
        <ProjectImgContainer>
        {images.map((image)=>(
            <ProjectImg src={ image }/>
        ))}
        </ProjectImgContainer>
    )
}

const ProjectFeaturesContainer = styled.div`
    grid-row: 3;
    grid-column: 3 / 8;
    margin-bottom: 62px;

    @media (max-width: 768px) {
        grid-column: 1 / 10;
        margin: 0 32px;
    }
`

const ProjectFeaturesH2 = styled.h2`
    padding: 8px 0;
    font-weight: lighter;
`

const ProjectFeaturesP = styled.p`
    padding: 8px 0;
    color: rgb(115, 115, 122);
`

const ProjectFeaturesHR = styled.hr`
    border: 1px solid rgb(39, 39, 42);
    margin: 16px 0;
`

const ProjectTitle = styled.h2`
    padding: 16px 0;
    font-size: 24px;
`

function ProjectFeatures({ features }) {

    return (       
        <>
        <ProjectFeaturesContainer>        
            <ProjectTitle>Key features</ProjectTitle>
            {features.map((feature)=>(
                Object.entries(feature).map(([key, value]) => (
                    <>
                        <ProjectFeaturesH2>{ key } </ProjectFeaturesH2>
                        <ProjectFeaturesP>{ value }</ProjectFeaturesP>
                        <ProjectFeaturesHR></ProjectFeaturesHR>
                    </>
                ))
            ))}
        </ProjectFeaturesContainer>
        </>
    )
}

const ProjectProcessP = styled.p`
    color: rgb(115, 115, 122);
    margin-bottom: 16px;
    padding: 8px 0;
`

const ProjectProcessContainer = styled.div`
    grid-column: 3 / 8;
    margin-bottom: 62px;

    @media (max-width: 768px) {
        grid-column: 1 / 10;
        margin: 0 32px;
    }
`

function ProjectProcess({ process }) {
    return(
    <ProjectProcessContainer>
        <ProjectTitle>My solution</ProjectTitle>
    {process.map((indProcess)=>(
        <ProjectProcessP>{ indProcess }</ProjectProcessP>
    ))}
    </ProjectProcessContainer>
    )

}

const ProjectArc = styled.div`
    grid-column: 3 / 8;
    margin-bottom: 62px;
    @media (max-width: 768px) {
        grid-column: 1 / 10;
        margin: 0 32px;
    }
`

const ProjectArcImg = styled.img`
    max-height: 700px;
    width: 100%;
    object-fit: contain;
    object-position: center;
    
    @media (max-width: 768px) {
        grid-column: 1 / 10;
        margin: 0;
    }
`
const ProjectChallengesContainer = styled.div`
    grid-column: 3 / 8;
    margin-bottom: 62px;

    @media (max-width: 768px) {
        grid-column: 1 / 10;
        margin: 0 32px;
    }
`

const ProjectLink = styled.a`
    grid-column: 3 / 8;
    text-decoration: none;
    margin-top: 32px;
    
`

function ProjectChallenges({ challenges }) {
    return (
        <ProjectChallengesContainer>
            <ProjectTitle>Challenges</ProjectTitle>
            {challenges.map((challenge)=>(
                Object.entries(challenge).map(([key, value])=>(
                    <>
                    <ProjectFeaturesH2>{ key }</ProjectFeaturesH2>
                    <ProjectFeaturesP>{ value }</ProjectFeaturesP>
                    </>
                ))
            ))}
        </ProjectChallengesContainer>
    )
}

function Project({ name, introduction, stack, images, features, process, architecture, challenges, link }) {
    

    return (
        <ProjectContainer>
            <ProjectDetails>
                <ProjectDetail>Project detail</ProjectDetail>
                <ProjectH2>{ name }</ProjectH2>
                <ProjectP>{ introduction }</ProjectP>
                <ProjectStackBtns stack={ stack }>
                </ProjectStackBtns>
            </ProjectDetails>
            <ProjectImages images={ images }>
            </ProjectImages>
            <ProjectFeatures features={ features }>
            </ProjectFeatures>
            <ProjectProcess process={ process }></ProjectProcess>
            <ProjectArc>
                <ProjectTitle>Architecture</ProjectTitle>
                <ProjectArcImg src={ architecture }/>
            </ProjectArc>
            <ProjectChallenges challenges={ challenges }></ProjectChallenges>
            <ProjectLink href={ link } target="_blank"><Button text="View Project"></Button></ProjectLink>
        </ProjectContainer>
    )
}

export default Project;