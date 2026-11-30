import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, Globe } from 'lucide-react';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

const ProjectCard = ({ title, desc, stack, url, visitSiteText }) => {
    const containerRef = useRef(null);
    const [scale, setScale] = useState(0.3);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const updateScale = () => {
            const width = el.clientWidth;
            if (width > 0) {
                setScale(width / DESKTOP_WIDTH);
            }
        };

        updateScale();
        const observer = new ResizeObserver(updateScale);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <article className="bg-gray-50 rounded-[20px] overflow-hidden border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full">
            {/* Desktop Live Page Preview */}
            <div
                ref={containerRef}
                className="relative w-full aspect-[16/10] bg-white overflow-hidden border-b border-gray-200"
            >
                <iframe
                    src={url}
                    title={title}
                    loading="lazy"
                    style={{
                        width: `${DESKTOP_WIDTH}px`,
                        height: `${DESKTOP_HEIGHT}px`,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                    }}
                    className="absolute top-0 left-0 border-0"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>

            {/* Project Details */}
            <div className="p-7 flex-1">
                <div className="mb-4 flex flex-wrap gap-2">
                    {stack.map((tech, i) => (
                        <span key={i} className="text-xs font-bold px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-700">
                            {tech}
                        </span>
                    ))}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{desc}</p>
            </div>

            {/* Card Footer */}
            <div className="bg-white border-t border-gray-100 px-7 py-5 flex items-center justify-between mt-auto">
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-primary transition-colors"
                >
                    <Globe size={17} aria-hidden="true" />
                    <span>{visitSiteText}</span>
                </a>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} — ${visitSiteText}`}
                    className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                >
                    <ExternalLink size={18} aria-hidden="true" />
                </a>
            </div>
        </article>
    );
};

const Projects = () => {
    const { t } = useTranslation();

    const projects = [
        {
            title: t('projects.p1_title'),
            desc: t('projects.p1_desc'),
            stack: ["IT Park Xorazm", "EdTech", "Web Platform"],
            url: "https://www.itcenterxorazm.uz/"
        },
        {
            title: t('projects.p2_title'),
            desc: t('projects.p2_desc'),
            stack: ["Khorezm", "Digital Ecosystem", "Web App"],
            url: "https://www.my-khorezm.uz/"
        },
        {
            title: t('projects.p3_title'),
            desc: t('projects.p3_desc'),
            stack: ["24 Mavzu", "EdTech", "IT Park Xorazm"],
            url: "https://www.kompyutersavodxonligi.uz/"
        }
    ];

    return (
        <section id="projects" className="w-full bg-white py-20 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('projects.title')}</h2>
                        <p className="text-gray-600 text-lg max-w-xl">{t('projects.subtitle')}</p>
                    </div>
                    <a
                        href="https://github.com/TemurbekReyimberdiyev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-bold hover:underline"
                    >
                        {t('projects.view_all')}
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((proj, idx) => (
                        <ProjectCard key={idx} {...proj} visitSiteText={t('projects.visit_site')} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
