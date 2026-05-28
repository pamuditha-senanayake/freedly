import { render, screen } from '@testing-library/react'
import { expect, test, describe } from 'vitest'
import ArticleCard from '../ArticleCard'

describe('ArticleCard', () => {
  const mockProps = {
    category: 'Blockchain News',
    time: '4 hours ago',
    title: 'Test Article Title',
    link: 'https://example.com',
  }

  test('renders article title correctly', () => {
    render(<ArticleCard {...mockProps} />)
    expect(screen.getByText('Test Article Title')).toBeInTheDocument()
  })

  test('renders category and time', () => {
    render(<ArticleCard {...mockProps} />)
    expect(screen.getByText('Blockchain News')).toBeInTheDocument()
    expect(screen.getByText('• 4 hours ago')).toBeInTheDocument()
  })

  test('renders link correctly', () => {
    render(<ArticleCard {...mockProps} />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/article/test-article-title')
  })

  test('renders thumbnail when provided', () => {
    render(<ArticleCard {...mockProps} hasThumbnail={true} thumbnailSrc="/test.png" />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', '/test.png')
  })
})
