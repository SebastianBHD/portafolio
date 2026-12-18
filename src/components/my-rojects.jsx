import { projects } from '../data/projects';
import ProjectCard from './project-card';
import { Button } from './ui/button'
import { NavLink } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

const PROJECTS = projects.filter((p) => p.featured);

function MyProjects() {
    const { t } = useTranslation();
    return (
        <>
            <div className='flex-col p-10 px-5 lg:p-16 justify-between gap-10'>
                <div className="flex items-center justify-center mb-8 lg:mb-12">
                    <div className="flex-grow h-px bg-gradient-to-r from-transparent via-tertiary/50 to-transparent" />
                    <h1 className="mx-6 md:mx-8 md:text-6xl text-3xl font-poppins text-center text-tertiary whitespace-normal break-words font-semibold tracking-tight bg-gradient-to-r from-tertiary to-tertiary/80 bg-clip-text cursor-default">
                        {t('myProjects.title')}
                    </h1>
                    <div className="flex-grow h-px bg-gradient-to-l from-transparent via-tertiary/50 to-transparent" />
                </div>
                <div className="flex justify-center items-center p-5">
                    <p className="md:text-3xl text-lg font-light font-poppins text-center text-tertiary whitespace-normal break-words cursor-default">
                        <i>{t('myProjects.subtitle')}</i>
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-24 xl:p-20 p-10 px-5 justify-items-center items-stretch">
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
                <div className='flex justify-center'>
                    <NavLink to='/my-projects' className='text-primary hover:text-primary underline'>
                        <Button size='lg'>{t('myProjects.viewAll')}</Button>
                    </NavLink>
                </div>
            </div>
        </>
    );
}

export default MyProjects;
