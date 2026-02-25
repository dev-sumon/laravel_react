import { Link } from "@inertiajs/react";

export default function Layout({ children }){
    return(
        <>
            <header>
                <nav className="flex justify-between mb-20">
                    <Link href="/">Home</Link>
                    <Link href="/posts/create">Create</Link>
                </nav>
            </header>

            <main>{children}</main>
        </>
    )
}