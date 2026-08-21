const BASE_URL = 'https://corsproxy.io/?url=https://api.deezer.com/search?q='

export async function searchTracks(query) {
    const response = await fetch(`${BASE_URL}${encodeURIComponent(query)}`)

    if (!response.ok) {
        throw new Error('Search failed')
    }

    const data = await response.json()
    return data.data
}