const socials = [
    { label: "GitHub", username: "@zeiynz", href: "https://github.com/zeiynz" },
    { label: "X", username: "@iamzeiyn", href: "https://x.com/iamzeiyn" },
    { label: "LinkedIn", username: "@zeiyn", href: "https://www.linkedin.com/in/zeiyn/" },
    { label: "Instagram", username: "@iamzeiyn", href: "https://instagram.com/iamzeiyn" },
    { label: "Email", username: "z3eiyn@gmail.com", href: "mailto:z3eiyn@gmail.com" },
]

export function Contact() {
    return (
        <section className="mt-12 space-y-4 text-sm">
            <h2 className="mb-4 text-sm font-medium">
                Connect
            </h2>

            <nav
                className="flex flex-col gap-1.5"
                aria-label="Social links"
            >
                {socials.map(({ label, username, href }) => (
                    <a
                        key={label}
                        href={href}
                        target={href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                        className="flex w-fit items-center transition-colors hover:opacity-70"
                    >
                        <span className="font-semibold text-foreground">
                            {label}
                        </span>

                        <span className="text-muted-foreground">
                            , {username}
                        </span>
                    </a>
                ))}
            </nav>
        </section>
    )
}