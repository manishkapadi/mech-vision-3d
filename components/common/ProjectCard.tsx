import { ImageReveal } from '@/components/common/ImageReveal'
import { VideoPlayer } from '@/components/common/VideoPlayer'
import type { Project } from '@/data/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group h-full bg-background-secondary rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-500">
      <div className="aspect-[4/5] overflow-hidden">
        {'video' in project ? (
          <VideoPlayer src={project.video} className="w-full h-full" autoPlay loop muted />
        ) : (
          <ImageReveal
            src={project.image}
            alt={project.title}
            width={800}
            height={1000}
            fit={project.imageFit}
            className="w-full h-full"
          />
        )}
      </div>

      <div className="p-6 space-y-3">
        <span className="text-xs font-medium tracking-wider uppercase text-accent-primary">
          {project.category}
        </span>

        <h3 className="text-heading-small font-display font-semibold text-text-primary">
          {project.title}
        </h3>

        <p className="text-body-medium text-text-secondary">{project.description}</p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="text-xs px-3 py-1.5 bg-background-primary text-text-secondary rounded-full"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
