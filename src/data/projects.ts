import vision360Img from '../assets/vision360.webp'
import incabideImg from '../assets/incabide.webp'

export type ProjectInfo = {
  // Llave en t.projects.items de los JSON de idioma (titulo y descripcion)
  id: 'vision360' | 'incabide',
  img: string,
  tecnologias: string[]
  liveUrl: string,
  githubUrl: string
}

const projects: ProjectInfo[] = [
  {
    id: "vision360",
    img: vision360Img,
    tecnologias: ["React", "Tailwind", "Zustand", "C#", ".NET", "AWS Lambda", "Azure SQL", "SendGrid", "Azure OpenAI"],
    liveUrl: "https://afpsiembra-pension-360--qa-hkcgbyhjd5h0fva7.eastus2-01.azurewebsites.net/login",
    githubUrl: ""
  },
  {
    id: "incabide",
    img: incabideImg,
    tecnologias: ["Angular", "Tailwind", ".NET 10", "C#", "Azure SQL", "WebSocket"],
    liveUrl: "https://sgs.incabide.gob.do/",
    githubUrl: ""
  }
]

export default projects
