import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import React from "react";

export default function Header() {
    return (
        <header className="flex w-full items-center justify-between px-6 py-4 bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            {/* Left Side: Title */}
            <div className="flex items-center gap-2">
                {/* Optional: You can use the Image component here if you have a logo */}
                {/* <Image src="/logo.png" alt="Logo" width={32} height={32} /> */}
                <h1 className="text-2xl font-bold tracking-tighter text-blue-600 dark:text-blue-400">
                    Tsender
                </h1>
            </div>

            {/* Right Side: GitHub Link & Connect Button */}
            <div className="flex items-center gap-6">
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
                    aria-label="View on GitHub"
                >
                    <FaGithub size={24} />
                </a>

                <ConnectButton />
            </div>
        </header>
    );
}