export function Footer() {
    return (
        <footer className="mt-auto">
            <div className="mx-auto flex max-w-3xl items-center justify-center px-6 py-6 text-xs text-muted-foreground sm:px-8 sm:py-5">
                <span className="whitespace-nowrap">
                    © {new Date().getFullYear()} Zain S.
                </span>
            </div>
        </footer>
    )
}