import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { LuArrowUpRight } from 'react-icons/lu';

interface CaseStudyCardProps {
    title: string;
    image: string;
    category: string;
    description: string;
    slug: string;
    onClick: () => void;
}

const CaseStudyCard = ({
    title,
    image,
    category,
    description,
    onClick,
}: CaseStudyCardProps) => {
    return (
        <div
            onClick={onClick}
            className={
                'group relative flex h-[260px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-3xl bg-card p-6 transition-all duration-700 ease-in-out lg:h-[520px]'
            }
        >
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-card">
                <img
                    src={image}
                    alt={title}
                    className={
                        'h-full w-full object-cover transition-transform duration-700'
                    }
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
            </div>
            {/* Content Overlay */}
            <div className="flex justify-between">
                <div
                    className={
                        'flex w-full grow flex-col gap-4 px-2 pt-4 transition-all duration-500'
                    }
                >
                    <div className="space-y-2">
                        <h3 className="text-forground text-2xl font-bold lg:text-3xl">
                            {title}
                        </h3>
                        {/* {selected && (
                            <p className="line-clamp-2 max-w-lg text-sm text-zinc-300 transition-all duration-500">
                                {description}
                            </p>
                        )} */}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <span className="text-forground rounded-full py-1 text-sm tracking-wider opacity-60">
                            {category}
                        </span>
                    </div>
                </div>
                <div className="relative col-span-2 flex justify-end pr-4">
                    <Link
                        href="#"
                        className={cn(
                            'z-40 flex size-10 items-center justify-center rounded-full border border-white/10 bg-[#0C1821]/80 text-white shadow-2xl backdrop-blur-xl transition-all group-hover:border-primary hover:bg-primary hover:text-white',
                            'right-6 bottom-6 md:right-8 md:bottom-8',
                            'my-auto lg:bottom-8',
                            'bottom-24 lg:bottom-8',
                        )}
                    >
                        <LuArrowUpRight
                            size={20}
                            className="duration-500 group-hover:rotate-45"
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CaseStudyCard;
