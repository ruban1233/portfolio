import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { AboutExperience } from "@/components/about/AboutExperience";
import { resumeData } from "@/data/resume";

export const metadata: Metadata = {
  title: "About SHANTHASHRUBAN T — Developer Profile | Santhas",
  description:
    "Interactive AI-powered Developer Profile of SHANTHASHRUBAN T — B.E. Computer Science & Engineering, Technical Skills, Projects, Experience, Education, and NCC Air Wing Achievements.",
};

export default function AboutPage() {
  const resumePath = path.join(
    process.cwd(),
    "public",
    "assets",
    "SHANTHASHRUBAN_T_Resume.pdf"
  );
  const resumeAvailable = fs.existsSync(resumePath);

  return (
    <>
      <AboutExperience resumeAvailable={resumeAvailable} />

      {/* Semantic résumé summary for screen readers & search engines */}
      <section className="sr-only" aria-label="Full Resume Overview">
        <h2>{resumeData.identity.name}</h2>
        <p>{resumeData.identity.aboutDesignation}</p>
        <p>{resumeData.about.careerObjective}</p>

        <h3>Technical Skills</h3>
        {resumeData.skills.map((group) => (
          <div key={group.category}>
            <h4>{group.category}</h4>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>{item.name}</li>
              ))}
            </ul>
          </div>
        ))}

        <h3>Education</h3>
        <ul>
          {resumeData.education.map((edu) => (
            <li key={`${edu.institution}-${edu.degreeOrLevel}`}>
              {edu.institution} — {edu.degreeOrLevel} ({edu.durationOrYear}) —{" "}
              {edu.metricLabel}: {edu.metricValue}
            </li>
          ))}
        </ul>

        <h3>Experience</h3>
        {resumeData.experiences.map((exp) => (
          <article key={exp.id}>
            <h4>
              {exp.position} at {exp.company} ({exp.employmentType},{" "}
              {exp.duration}) — {exp.location}
            </h4>
            {exp.responsibilities && exp.responsibilities.length > 0 && (
              <ul>
                {exp.responsibilities.map((resp) => (
                  <li key={resp}>{resp}</li>
                ))}
              </ul>
            )}
          </article>
        ))}

        <h3>Projects</h3>
        {resumeData.projects.map((proj) => (
          <article key={proj.code}>
            <h4>
              {proj.code}: {proj.title}
            </h4>
            <p>{proj.description}</p>
          </article>
        ))}

        <h3>Interests</h3>
        <ul>
          {resumeData.interests.map((interest) => (
            <li key={interest.title}>{interest.title}</li>
          ))}
        </ul>

        <h3>NCC and Achievements</h3>
        <p>
          {resumeData.ncc.activity}: {resumeData.ncc.achievement}
        </p>

        <h3>Contact</h3>
        <p>
          Email: {resumeData.contact.email} | Phone: {resumeData.contact.phone}
        </p>
      </section>
    </>
  );
}
