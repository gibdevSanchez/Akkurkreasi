import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { type MouseEvent, type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';

interface MagneticPillProps {
    children: string;
    href?: string;
    onClick?: () => void;
    variant?: 'dark' | 'light' | 'ghost' | 'ghost-dark';
    size?: 'sm' | 'md' | 'lg';
    showArrow?: boolean;
    external?: boolean;
    icon?: ReactNode;
    className?: string;
    cursorLabel?: string;
}

export function MagneticPill({
    children,
    href,
    onClick,
    variant = 'dark',
    size = 'md',
    showArrow = true,
    external = false,
    icon,
    className,
    cursorLabel = 'BUKA',
}: MagneticPillProps) {
    const innerRef = useRef<HTMLDivElement | null>(null);

    const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
        const el = innerRef.current;
        if (!el) {
            return;
        }
        const rect = el.getBoundingClientRect();
        const relX = (event.clientX - rect.left - rect.width / 2) * 0.22;
        const relY = (event.clientY - rect.top - rect.height / 2) * 0.28;
        el.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
    };

    const handleMouseLeave = () => {
        const el = innerRef.current;
        if (!el) {
            return;
        }
        el.style.transform = 'translate3d(0px, 0px, 0)';
    };

    const variantClasses = {
        dark: 'bg-[#39B29A] text-white border border-[#39B29A] hover:bg-[#2E9984] hover:border-[#2E9984]',
        light: 'bg-white text-[#16352F] border border-white hover:bg-[#F1FBF8]',
        ghost: 'bg-white/75 text-[#16352F] border border-[#39B29A]/30 backdrop-blur-md hover:border-[#39B29A] hover:bg-white',
        'ghost-dark':
            'bg-white/15 text-white border border-white/30 backdrop-blur-md hover:border-white/60 hover:bg-white/25',
    }[variant];

    const sizeClasses = {
        sm: 'h-9 px-4 text-[13px] gap-2',
        md: 'h-11 px-5 text-sm gap-2.5',
        lg: 'h-13 px-6.5 text-[15px] gap-3',
    }[size];

    const sharedClasses = cn(
        'group inline-flex cursor-pointer items-center justify-center rounded-full font-medium tracking-[-0.015em] transition-colors duration-300 select-none',
        variantClasses,
        sizeClasses,
        className,
    );

    const content = (
        <div
            ref={innerRef}
            className="inline-flex items-center gap-2 transition-transform duration-300 ease-out will-change-transform"
        >
            {icon}
            <span className="pill-roll-track">
                <span>{children}</span>
                <span aria-hidden="true">{children}</span>
            </span>
            {showArrow && (
                <span className="inline-flex size-5 items-center justify-center overflow-hidden rounded-full">
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
            )}
        </div>
    );

    if (href && !external && !href.startsWith('#') && !onClick) {
        return (
            <Link
                href={href}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                data-cursor={cursorLabel}
                className={sharedClasses}
            >
                {content}
            </Link>
        );
    }

    if (href) {
        return (
            <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                onClick={(event) => {
                    if (onClick) {
                        event.preventDefault();
                        onClick();
                    }
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                data-cursor={cursorLabel}
                className={sharedClasses}
            >
                {content}
            </a>
        );
    }

    return (
        <button
            type="button"
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            data-cursor={cursorLabel}
            className={sharedClasses}
        >
            {content}
        </button>
    );
}
