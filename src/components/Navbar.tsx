"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, colors } from "@/constants/theme";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className='fixed top-0 w-full z-50 border-b border-gray-800'
      style={{ background: colors.gradient.metallic }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between h-16'>
          <div className='flex-shrink-0 flex items-center'>
            <Link
              href='/'
              className='text-xl font-semibold bg-gradient-to-r from-[#006D77] to-[#83C5BE] bg-clip-text text-transparent'
            >
              Adam Oliver
            </Link>
          </div>
          <div className='flex space-x-8'>
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors duration-300
                  ${
                    pathname === item.path
                      ? "text-[#83C5BE] border-b-2 border-[#83C5BE]"
                      : "text-gray-300 hover:text-[#83C5BE]"
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
