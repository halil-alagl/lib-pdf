"use client"

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Cog6ToothIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export default function Settings() {
    const router = useRouter();
    // `useState` is used to store the library path
    const [libraryPath, setLibraryPath] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const settingsOpen = searchParams.get("settings") === "true";

    const openSettings = useCallback(() => {
        // When the settings dialog is opened, we can load the saved path
        // For now, we'll just log it. We can implement loading from localStorage later.
        const savedPath = localStorage.getItem("libraryPath");
        if (savedPath) {
            setLibraryPath(savedPath);
        }
        const params = new URLSearchParams(searchParams.toString());
        params.set("settings", "true");
        router.push(`${pathname}?${params.toString()}`);
    }, [pathname, router, searchParams]);

    const closeSettings = useCallback(() => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("settings");
        router.push(`${pathname}?${params.toString()}`);
    }, [pathname, router, searchParams]);

    const handleChooseFolderClick = () => {
        fileInputRef.current?.click();
    };

    const handleFolderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            // The `webkitRelativePath` property gives the path of the file relative to the selected directory.
            // We can extract the directory name from the path of the first file.
            const path = files[0].webkitRelativePath;
            const directory = path.split('/')[0];

            if (directory) {
                setLibraryPath(directory);
                // Save the path to localStorage for persistence
                localStorage.setItem("libraryPath", directory);
            }
        }

        // Reset the input value to allow selecting the same folder again
        // after closing and reopening the settings.
        if (event.target) {
            event.target.value = '';
        }
    };


    return (
        <>
            <button onClick={openSettings} className="text-zinc-500 hover:text-zinc-700">
                <span className="sr-only">Open settings</span>
                <Cog6ToothIcon className="h-6 w-6" />
            </button>
            <Dialog open={settingsOpen} onClose={closeSettings} className="relative z-50">
                <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
                <div className="fixed inset-0 flex w-screen items-center justify-center p-4 ">
                    <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-md bg-white p-6 text-left align-middle shadow-xl transition-all">
                        <div className="flex items-start justify-between">
                            <DialogTitle as="h3" className="text-lg font-medium leading-6 text-gray-900">
                                Settings
                            </DialogTitle>
                            <button type="button" className="text-gray-400 hover:text-gray-500" onClick={closeSettings}>
                                <span className="sr-only">Close settings</span>
                                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>
                        <div className="mt-4">
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                                        Library Location
                                    </label>
                                    <div className="mt-1 flex rounded-md shadow-sm">
                                        <span className="inline-flex grow items-center rounded-l-md border border-r-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                                            {libraryPath || "No folder selected"}
                                        </span>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleFolderChange}
                                            className="hidden"
                                            // @ts-ignore
                                            webkitdirectory=""
                                            multiple
                                        />
                                        <button type="button" onClick={handleChooseFolderClick} className="relative -ml-px inline-flex items-center space-x-2 rounded-r-md border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
                                            Choose Folder
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
        </>
    )
}