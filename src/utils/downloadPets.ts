import type { Pet } from '../types/pet'

function fileExtensionFromUrl(url: string) {
  const cleanedUrl = url.split('?')[0]
  const lastSegment = cleanedUrl.split('/').pop() ?? ''

  if (lastSegment.includes('.')) {
    return `.${lastSegment.split('.').pop() ?? 'jpg'}`
  }

  return '.jpg'
}

function sanitizeFileName(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

async function downloadAsset(url: string, fileName: string) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Unable to download ${fileName}.`)
  }

  const blob = await response.blob()
  const objectUrl = URL.createObjectURL(blob)
  const anchor = document.createElement('a')

  anchor.href = objectUrl
  anchor.download = fileName
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(objectUrl)
}

export async function downloadPets(pets: Pet[]) {
  // Download sequentially so browsers reliably honor multiple downloads.
  for (const pet of pets) {
    const extension = fileExtensionFromUrl(pet.imageUrl)
    await downloadAsset(pet.imageUrl, `${sanitizeFileName(pet.title)}${extension}`)
  }
}
