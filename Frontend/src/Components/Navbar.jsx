import { Link } from "react-router-dom";
import { PlusIcon } from "lucide-react";

export default function Navbar() {
    return (
        <header className="bg-base-300 border-b border-base-content/10">
            <div className="mx-auto max-w-6xl p-4">
                {/* Left: Logo */}
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-primary font-mono tracking-tight">ThinkBoard</h1>



                    {/* Right: New Note Button */}
                    <div className="flex items-center gap-4">
                        <Link to="/create" className="btn btn-primary rounded-full gap-2">
                            <PlusIcon className="size-5" />
                            <span>New Note</span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
