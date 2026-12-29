import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import FeaturedProjects from '@/components/FeaturedProjects'
import WorkExperience from '@/components/WorkExperience'
import Greeting from '@/components/Greeting'
import LatestCertificates from '@/components/LatestCertificates'
import certificateData from '@/data/Certificate.json'
import MenuBar from '@/components/MenuBar'
import projectData from '@/data/ProjectData.json'
import experienceData from '@/data/Experience.json'

describe('home-redesign', () => {
  it('home-redesign: links the first three projects to their detail pages', () => {
    render(<MemoryRouter><FeaturedProjects isComp /></MemoryRouter>)
    projectData.slice(0, 3).forEach((project) => {
      expect(screen.getByText(project.title).closest('a')).toHaveAttribute('href', `/project/${project.id}`)
    })
  })

  it('home-redesign: shows the latest certificates with their image and credential link', () => {
    render(<MemoryRouter><LatestCertificates isComp /></MemoryRouter>)
    certificateData.slice(0, 3).forEach((certificate) => {
      const link = screen.getByText(certificate.title).closest('a')
      expect(link).toHaveAttribute('href', certificate.credentialUrl)
      expect(link?.querySelector('img')).toHaveAttribute('src', certificate.imageUrl)
    })
  })

  it('home-redesign: opens only the latest job, and keeps achievements on mobile', () => {
    const { container } = render(<WorkExperience isComp={false} />)
    const details = Array.from(container.querySelectorAll('details'))
    expect(details.map((item) => item.open)).toEqual(experienceData.map((_, index) => index === 0))
    expect(screen.getByText(experienceData[1].achievements[0])).toBeInTheDocument()
  })

  it('company-logo: shows the logo of each company', () => {
    const { container } = render(<WorkExperience isComp />)
    const sources = Array.from(container.querySelectorAll('img')).map((image) => image.getAttribute('src'))
    expect(sources).toEqual(experienceData.map((job) => `${import.meta.env.BASE_URL}${job.logo.src}`))
  })

  it('home-redesign: hero does not show gender', () => {
    render(<Greeting isComp />)
    expect(screen.queryByText(/gender/i)).not.toBeInTheDocument()
  })

  it('home-redesign: marks the current page in the menu', () => {
    render(
      <MemoryRouter initialEntries={['/skills']}>
        <MenuBar menuItems={[{ name: 'Home', path: '/', icon: null }, { name: 'Skills', path: '/skills', icon: null }]} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })
})
