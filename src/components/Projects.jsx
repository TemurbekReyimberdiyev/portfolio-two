import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, Globe } from 'lucide-react';

const ProjectCard = ({ title, desc, stack, url, domain, visitSiteText }) => (
    <article className="bg-gray-50 rounded-[20px] overflow-hidden border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full">
        {/* Live Page Preview */}
        <div className="bg-gray-900 border-b border-gray-200">
            <div className="flex items-center justify-between px-4 py-2.5 bg-gray-100 border-b border-gray-200">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-0.5 bg-white rounded-full border border-gray-200 text-xs text-gray-600 font-medium truncate max-w-[70%]">
                    <Globe size={12} className="text-primary shrink-0" aria-hidden="true" />
                    <span className="truncate">{domain}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true"></span>
                    Live
                </span>
            </div>
            <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
                <iframe
                    src={url}
                    title={title}
                    loading="lazy"
                    className="w-full h-full border-0"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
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

const Projects = () => {
    const { t } = useTranslation();

    const projects = [
        {
            title: t('projects.p1_title'),
            desc: t('projects.p1_desc'),
            stack: ["IT Park Xorazm", "EdTech", "Web Platform"],
            url: "https://www.itcenterxorazm.uz/",
            domain: "itcenterxorazm.uz"
        },
        {
            title: t('projects.p2_title'),
            desc: t('projects.p2_desc'),
            stack: ["Khorezm", "Digital Ecosystem", "Web App"],
            url: "https://www.my-khorezm.uz/",
            domain: "my-khorezm.uz"
        },
        {
            title: t('projects.p3_title'),
            desc: t('projects.p3_desc'),
            stack: ["24 Mavzu", "EdTech", "IT Park Xorazm"],
            url: "https://www.kompyutersavodxonligi.uz/",
            domain: "kompyutersavodxonligi.uz"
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
