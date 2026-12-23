'use client'

import { useState } from 'react'
import { Button } from '@/components/common/Button'
import { ProjectCard } from '@/components/common/ProjectCard'
import { projects, projectCategories, type ProjectCategory } from '@/data/projects'

const filters = ['All', ...projectCategories] as const

export function ProjectGallery() {
  const [active, setActive] = useState<'All' | ProjectCategory>('All')
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((filter) => (
          <Button
            key={filter}
            size="small"
            variant={active === filter ? 'primary' : 'outline'}
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
          >
            {filter}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  )
}
