import { useEffect, useState } from 'react'

import type { Pet, PetsStatus } from '../types/pet'

const PETS_ENDPOINT = 'https://eulerity-hackathon.appspot.com/pets'

type ApiPet = {
  title: string
  description: string
  url: string
  created: string
}

type PetsDataState = {
  pets: Pet[]
  status: PetsStatus
  errorMessage: string | null
  reload: () => void
}

function isApiPet(value: unknown): value is ApiPet {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const pet = value as Record<string, unknown>

  return (
    typeof pet.title === 'string' &&
    typeof pet.description === 'string' &&
    typeof pet.url === 'string' &&
    typeof pet.created === 'string'
  )
}

function createPetId(title: string, index: number) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  return `${slug || 'pet'}-${index}`
}

function estimateFileSize(url: string) {
  let hash = 0

  for (const character of url) {
    hash = (hash * 31 + character.charCodeAt(0)) % 280_000
  }

  return 180_000 + hash
}

async function resolveFileSize(url: string) {
  try {
    const response = await fetch(url, { method: 'HEAD' })

    if (!response.ok) {
      return estimateFileSize(url)
    }

    const contentLength = response.headers.get('content-length')
    const parsedLength = contentLength ? Number(contentLength) : Number.NaN

    return Number.isFinite(parsedLength) ? parsedLength : estimateFileSize(url)
  } catch {
    return estimateFileSize(url)
  }
}

async function normalizePets(apiPets: ApiPet[]) {
  return Promise.all(
    apiPets.map(async (pet, index): Promise<Pet> => {
      const fileSizeBytes = await resolveFileSize(pet.url)
      const sourceHost = new URL(pet.url).hostname.replace(/^www\./, '')

      return {
        id: createPetId(pet.title, index),
        title: pet.title,
        description: pet.description,
        createdAt: pet.created,
        imageUrl: pet.url,
        fileSizeBytes,
        sourceUrl: pet.url,
        sourceHost,
      }
    }),
  )
}

export function usePetsData(): PetsDataState {
  const [pets, setPets] = useState<Pet[]>([])
  const [status, setStatus] = useState<PetsStatus>('loading')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let isCancelled = false

    async function loadPets() {
      try {
        const response = await fetch(PETS_ENDPOINT)

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`)
        }

        const data: unknown = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('The pets API response was not an array.')
        }

        const apiPets = data.filter(isApiPet)

        if (apiPets.length !== data.length) {
          throw new Error('One or more pet records were missing required fields.')
        }

        const parsedPets = await normalizePets(apiPets)

        if (isCancelled) {
          return
        }

        setPets(parsedPets)
        setStatus(parsedPets.length === 0 ? 'empty' : 'ready')
      } catch (error) {
        if (isCancelled) {
          return
        }

        setPets([])
        setStatus('error')
        setErrorMessage(
          error instanceof Error ? error.message : 'An unknown error occurred while loading pets.',
        )
      }
    }

    void loadPets()

    return () => {
      isCancelled = true
    }
  }, [reloadToken])

  function reload() {
    setStatus('loading')
    setErrorMessage(null)
    setReloadToken((currentValue) => currentValue + 1)
  }

  return {
    pets,
    status,
    errorMessage,
    reload,
  }
}
