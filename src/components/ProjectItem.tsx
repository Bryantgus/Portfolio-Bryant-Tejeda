import github from '../assets/githubLogo.svg'
import live from '../assets/live.png'

type Props = {
  title: string
  img: string
  description: string
  tecnologias: string[]
  liveUrl: string
  githubUrl: string
}

const linkClass = 'glass flex items-center gap-2 px-4 py-1.5 rounded-xl cursor-pointer transition hover:border-green2/60 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-green2'

export default function ProjectItem({ title, img, description, tecnologias, liveUrl, githubUrl }: Props) {
  return (
    <div className="w-full h-full flex flex-col glass rounded-3xl p-3 sm:p-4 transition duration-300 hover:scale-[1.02] hover:border-green2/60">
      <img
        src={img}
        alt={title}
        width={900}
        height={430}
        loading="lazy"
        decoding="async"
        className="w-full h-40 sm:h-48 object-cover rounded-2xl border border-white/10"
      />

      <div className="px-2 pt-3 pb-1 flex flex-col flex-1">
        <p className="text-text1 font-extrabold text-xl sm:text-2xl mb-2">{title}</p>
        <p className="text-gray1 font-medium text-sm sm:text-base leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2 mt-3 mb-3">
          {tecnologias.map((item: string) => {
            return (
              <div className="glass-chip px-3 py-0.5 rounded-lg w-fit text-green-200 font-semibold text-[13px] text-center"
                key={item}>
                {item}
              </div>
            )
          })}
        </div>

        {(liveUrl !== "" || githubUrl !== "") &&
          <div className='flex flex-wrap gap-3 font-semibold text-white text-base mt-auto pt-3 border-t border-white/15'>
            {liveUrl !== "" &&
              <a href={liveUrl} target='_blank' rel='noopener noreferrer' className={linkClass}>
                <img src={live} className='w-6 h-7 object-contain' alt="" />
                <p>Live</p>
              </a>
            }

            {githubUrl !== "" &&
              <a href={githubUrl} target='_blank' rel='noopener noreferrer' className={linkClass}>
                <img src={github} className='w-6 h-6' alt="" />
                <p>Github</p>
              </a>
            }
          </div>
        }
      </div>
    </div>
  )
}
