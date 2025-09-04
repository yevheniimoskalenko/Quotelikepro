interface ratingI {
    readonly rate: number
    readonly count: number
}

export interface productI {
    readonly id: number
    readonly uniqId?: number
    readonly title: string
    readonly price: number
    readonly description: string
    readonly category: string
    readonly image: string
    readonly rating: ratingI
}