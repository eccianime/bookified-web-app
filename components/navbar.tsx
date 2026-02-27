'use client';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const navItems = [
    { label: 'Library', href: '/' },
    { label: 'Add New', href: '/books/new' },
  ];
  return (
    <header className='w-full fixed z-50 bg-(--bg-primary)'>
      <div className='wrapper navbar-height py-4 flex justify-between items-center'>
        <Link href='/' className='items-center flex gap-0.5'>
          <Image
            src='/assets/logo.png'
            alt='Bookified'
            width={42}
            height={26}
          />
          <span className='logo-text '>Bookified</span>
        </Link>
        <nav className='w-fit flex gap-7.5 items-center'>
          {navItems.map(({ label, href }) => {
            const isActive =
              href === pathname || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={label}
                href={href}
                className={cn(
                  'nav-link-base',
                  isActive ? 'nav-link-active' : 'text-black hover:opacity-70',
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
