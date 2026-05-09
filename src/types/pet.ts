export type Pet = {
  id: string
  title: string
  description: string
  createdAt: string
  imageUrl: string
  fileSizeBytes: number
  sourceUrl: string
  sourceHost: string
}

export type PetsStatus = 'loading' | 'error' | 'empty' | 'ready'

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'date-newest'
  | 'date-oldest'
