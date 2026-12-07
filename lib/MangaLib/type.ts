interface Branches {
    created_at: string
    id: number
}

export interface Chapter {
    id: number
    index: number
    item_number: number
    volume: string
    number: string
    name: string
    branches: Branches[]
}
