import { projectsData } from "@/data/projects";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { Code2 } from "lucide-react";

export function ProjectsSection() {
  return (
    <SectionContainer id="projects" variant="primary" className="border-b border-[#E2DDD3]">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Sample Training Projects"
          title="Don't Just Learn AI. Build With It."
          description="During guided labs, you build practical prototypes that reinforce core concepts. Below are sample training projects included across our curriculum."
        />
        <span className="inline-flex self-start rounded-sm border border-[#E2DDD3] bg-[#EFECE5] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#77736C] lg:self-auto">
          Sample Curriculum Projects
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-6 transition-colors hover:border-[#191919]/40"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-3">
                <span className="font-mono text-xs font-semibold text-[#F26A38]">
                  PROJECT {project.number}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#77736C]">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-4 flex items-center gap-2 font-display text-xl font-semibold text-[#191919]">
                <Code2 className="h-4 w-4 text-[#F26A38]" aria-hidden="true" />
                <span>{project.title}</span>
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#77736C]">
                {project.description}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#191919]">
                  What You Learn
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[#77736C]">
                  {project.skillsLearned.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#E6B85C]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E2DDD3] pt-4">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-sm bg-[#EFECE5] px-2.5 py-1 font-mono text-[11px] text-[#191919]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
