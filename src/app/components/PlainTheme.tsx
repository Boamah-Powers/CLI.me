'use client';

import Link from 'next/link';
import { profileData } from '@/app/lib/profileData';
import { portfolioSections } from '@/app/lib/portfolioSections';
import type { PortfolioSection } from '@/app/lib/portfolioSections';
import MusicPlayer from '@/app/components/MusicPlayer';

type PlainThemeProps = {
  section?: PortfolioSection;
};

export default function PlainTheme({ section = 'about' }: PlainThemeProps) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:flex-row md:px-8 lg:px-12">
        <aside className="md:sticky md:top-8 md:h-fit md:w-64 lg:w-72">
          <div className="rounded-none border border-gray-200 bg-gray-50 p-5 shadow-sm">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight">{profileData.name}</h1>
              <p className="mt-2 text-sm text-gray-600">{profileData.title}</p>
            </div>

            <nav aria-label="Section navigation">
              <ul className="space-y-2 text-sm">
                {portfolioSections.map(link => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      aria-current={section === link.id ? 'page' : undefined}
                      className={`block rounded-sm border px-3 py-2 transition-colors ${
                        section === link.id
                          ? 'border-gray-200 bg-white text-gray-900'
                          : 'border-transparent text-gray-700 hover:border-gray-200 hover:bg-white hover:text-gray-900'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        <main className="flex-1 max-w-3xl">
          <header className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gray-500">Portfolio</p>
          </header>

          {section === 'about' && <section id="about" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">About Me</h2>
          <p className="text-gray-700 leading-relaxed">{profileData.about}</p>
        </section>}

        {section === 'experience' && <section id="experience" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Experience</h2>
          <div className="space-y-6">
            {profileData.experiences.map(experience => (
              <div key={`${experience.title}-${experience.organization}`} className="border rounded-lg p-6 bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-3">
                  <div>
                    <p className="text-sm uppercase tracking-wide text-gray-500">{experience.period}</p>
                    <h3 className="text-xl font-semibold">{experience.title}</h3>
                  </div>
                  <p className="text-gray-700 font-medium">{experience.organization}</p>
                </div>
                <p className="text-gray-700 mb-4">{experience.summary}</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {experience.highlights.slice(0, 2).map(highlight => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>}

        {section === 'skills' && <section id="skills" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium mb-2">Frontend</h3>
              <ul className="list-disc list-inside text-gray-700">
                {profileData.skills.frontend.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Backend</h3>
              <ul className="list-disc list-inside text-gray-700">
                {profileData.skills.backend.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Databases</h3>
              <ul className="list-disc list-inside text-gray-700">
                {profileData.skills.databases.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Other</h3>
              <ul className="list-disc list-inside text-gray-700">
                {profileData.skills.other.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>}

        {section === 'projects' && <section id="projects" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Projects</h2>
          <div className="space-y-8">
            {profileData.projects.map(project => (
              <div key={project.id} className="border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-2">{project.name}</h3>
                <p className="text-gray-700 mb-4">
                  {project.description}
                </p>
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Key Features:</h4>
                  <ul className="list-disc list-inside text-gray-700">
                    {project.features.map(feature => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub →
                </a>
              </div>
            ))}
          </div>
        </section>}

        {section === 'papers' && <section id="papers" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Papers</h2>
          <div className="space-y-4">
            {profileData.papers.map(paper => (
              <article key={paper.id} className="border rounded-lg p-6 bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">{paper.title}</h3>
                <p className="text-gray-700 mb-4">{paper.abstract}</p>
                <a
                  href={paper.link}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View paper in browser →
                </a>
              </article>
            ))}
          </div>
        </section>}

        {section === 'music' && <section id="music" className="mb-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Music</h2>
          <MusicPlayer tracks={profileData.music} />
        </section>}

        {section === 'contact' && <section id="contact" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <div className="space-y-2 text-gray-700">
            <p>Email: {profileData.contact.email}</p>
            <p>
              GitHub:{' '}
              <a
                href={profileData.contact.github}
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {profileData.contact.github.replace('https://', '')}
              </a>
            </p>
            <p>
              LinkedIn:{' '}
              <a
                href={profileData.contact.linkedin}
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {profileData.contact.linkedin.replace('https://', '')}
              </a>
            </p>
          </div>
        </section>}
        </main>
      </div>
    </div>
  );
}