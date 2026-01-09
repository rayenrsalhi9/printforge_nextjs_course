'use client'
import Form from 'next/form'
import { usePathname } from 'next/navigation'
import { FaSearch } from 'react-icons/fa'

export default function SearchBox() {

    const pathname = usePathname()

    return (
        <Form action={pathname} className="relative mb-12">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-4 w-4 text-gray-400" />
            </div>
            <input
                name="search"
                type="text"
                autoComplete='off'
                placeholder="Search a model..."
                className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-indigo-50 transition-all duration-200 hover:border-gray-300"
            />
        </Form>
    )
}