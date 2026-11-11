export default function Loading() {
    return (
        <div className="flex animate-pulse flex-col gap-10 md:flex-row">
            <div className="aspect-2/3 max-w-100 rounded-lg bg-neutral-800 md:min-w-60 xl:max-w-75" />
            <div className="flex flex-1 flex-col gap-4">
                <div className="h-8 w-2/3 rounded bg-neutral-800" />
                <div className="h-4 w-1/3 rounded bg-neutral-800" />
                <div className="h-4 w-1/2 rounded bg-neutral-800" />
                <div className="mt-4 flex gap-2">
                    <div className="h-12 w-40 rounded-xl bg-neutral-800" />
                    <div className="h-12 w-12 rounded-xl bg-neutral-800" />
                </div>
            </div>
        </div>
    )
}
