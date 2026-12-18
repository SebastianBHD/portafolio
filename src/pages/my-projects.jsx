import { projects } from '../data/projects';
import ProjectCard from '../components/project-card';
import { useTranslation } from '../hooks/useTranslation';

const PROJECTS = projects;

function MyProjects() {
    const { t } = useTranslation();
    return (
        <>
            <div className="container mx-auto w-screen p-4">
                <div>
                    <div className="flex items-center justify-center mb-8 lg:mb-12">
                        <div className="flex-grow h-px bg-gradient-to-r from-transparent via-tertiary/50 to-transparent" />
                        <h1 className="mx-6 md:mx-8 md:text-6xl text-3xl font-poppins text-center text-tertiary whitespace-normal break-words font-semibold tracking-tight bg-gradient-to-r from-tertiary to-tertiary/80 bg-clip-text cursor-default">
                            {t('myProjects.title')}
                        </h1>
                        <div className="flex-grow h-px bg-gradient-to-l from-transparent via-tertiary/50 to-transparent" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-24 xl:p-20 p-10 px-5 justify-items-center items-stretch animate-ascend">
                    {PROJECTS.map((p) => (
                        <div className='w-full h-full' key={p.key}>
                            <ProjectCard
                                img={p.img}
                                live={p.live}
                                previewUrl={p.previewUrl}
                                liveOrigins={p.liveOrigins}
                                link={p.link}
                                desc={t(`myProjects.projects.${p.key}.description`)}
                                projectTitle={t(`myProjects.projects.${p.key}.title`)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default MyProjects;