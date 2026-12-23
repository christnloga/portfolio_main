import { Link, router } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import useEmblaCarousel from 'embla-carousel-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { HiArrowSmallLeft, HiArrowSmallRight } from 'react-icons/hi2';

import { index as getCaseStudies } from '@/actions/App/Http/Controllers/Api/CaseStudyController';
import { show as showCaseStudy } from '@/actions/App/Http/Controllers/CaseStudyController';
import type { CaseStudy as DbCaseStudy } from '@/types';
import CaseStudyCard from './CaseStudyCard';
import { t } from 'i18next';
import { LuArrowUpRight } from 'react-icons/lu';

interface LocalCaseStudy {
    is_published: boolean;
    id: string | number;
    title: string;
    category: string;
    image: string;
    background: string;
    description: string;
    color: string;
}

const CaseStudies = () => {
    const {
        data: caseStudies = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['case-studies'],
        queryFn: async () => {
            const route = getCaseStudies();
            const response = await fetch(route.url);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();

            // Map DB data to component expected format if necessary
            return data.map((study: DbCaseStudy) => ({
                id: study.slug, // using slug as unique key
                title: study.title,
                category: study.category || 'Design & Dev',
                image: study.cover_image_url || '/placeholder.png',
                background: study.cover_image_url || '/placeholder.png',
                description: study.short_description,
                color: 'from-sky-500/20', // Default color for now
            })) as LocalCaseStudy[];
        },
    });

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [emblaMainRef, emblaMainApi] = useEmblaCarousel({
        align: 'start',
        containScroll: false,
        dragFree: true,
        loop: false,
    });

    const [activeFilter, setActiveFilter] = useState(1);

    const onSelect = useCallback(() => {
        if (!emblaMainApi) return;
        setSelectedIndex(emblaMainApi.selectedScrollSnap());
    }, [emblaMainApi]);

    useEffect(() => {
        if (!emblaMainApi) return;

        // Avoid calling setState synchronously during render by using setTimeout
        // or relying purely on Embla events.
        emblaMainApi.on('select', onSelect).on('reInit', onSelect);

        // Initial call after component mounts
        setTimeout(() => {
            onSelect();
        }, 0);
    }, [emblaMainApi, onSelect]);

    const scrollTo = useCallback(
        (index: number) => {
            if (emblaMainApi) emblaMainApi.scrollTo(index);
        },
        [emblaMainApi],
    );

    const scrollPrev = useCallback(() => {
        if (emblaMainApi) emblaMainApi.scrollPrev();
    }, [emblaMainApi]);

    const scrollNext = useCallback(() => {
        if (emblaMainApi) emblaMainApi.scrollNext();
    }, [emblaMainApi]);

    const navFilters = [
        {
            id: 1,
            title: t('UX & UI'),
        },
        {
            id: 2,
            title: t('Design & Dev'),
        },
        {
            id: 3,
            title: t('Solution Architecture'),
        },
        {
            id: 4,
            title: t('Fullstack dev'),
        },
    ];

    if (isLoading) {
        return (
            <div className="relative flex h-full w-full items-center justify-center py-28 lg:flex">
                <div className="animate-pulse text-sky-500">
                    Loading Case Studies...
                </div>
            </div>
        );
    }

    if (isError || !caseStudies.length) {
        return null; // Or show a fallback
    }

    return (
        <section
            id="work"
            className="relative z-10 flex flex-col items-center bg-card/70"
        >
            <div className="relative flex h-full w-full flex-col items-center overflow-hidden py-24 lg:py-32">
                {/* Background Glows */}
                <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
                <div className="pointer-events-none absolute right-1/4 -bottom-24 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />

                {/* Dynamic Background Image Crossfade */}
                <div className="absolute inset-0 -z-20 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedIndex}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 0.15, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 1, ease: 'easeInOut' }}
                            className="absolute inset-0"
                        >
                            <img
                                src={
                                    caseStudies[
                                        selectedIndex % caseStudies.length
                                    ].background
                                }
                                alt=""
                                className="h-full w-full object-cover blur-2xl saturate-150"
                            />
                            <div className="absolute inset-0 bg-linear-to-b from-background via-background/80 to-background" />
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="my-auto w-full max-w-6xl px-4">
                    <div className="flex w-full flex-col gap-6 px-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:px-0">
                        <div className="space-y-4">
                            {/* <div className="flex">
                                <span className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase shadow-[0_0_15px_-3px_rgba(0,166,244,0.3)]">
                                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                    Case Studies
                                </span>
                            </div> */}
                            <h2 className="text-3xl font-semibold text-foreground lg:text-5xl/tight">
                                Featured{' '}
                                <span className="text-primary">Projects</span>
                            </h2>
                            <p className="max-w-md text-muted-foreground lg:text-base">
                                A curated selection of my most impactful digital
                                products and technical solutions.
                            </p>
                        </div>
                        {/* Navigation Buttons */}
                        <Link
                            href={'#'}
                            className="group hidden font-base relative lg:flex h-14 items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-8 text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(0,166,244,0.8)]"
                        >
                            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                            <span className="relative z-10">
                                {t('View All Projects')}
                            </span>
                            <LuArrowUpRight
                                className="relative z-10"
                                size={22}
                            />
                        </Link>
                    </div>

                    <div className="relative z-10 hidden items-center gap-1 lg:flex">
                        {navFilters.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`group font-base relative px-4 py-2 text-sm transition-colors ${
                                    filter.id == activeFilter
                                        ? 'rounded-xl bg-foreground/5 text-foreground'
                                        : 'text-muted-foreground hover:text-foreground active:opacity-80'
                                }`}
                            >
                                {filter.title}
                                {/* {filter.id == activeFilter && (
                                    <motion.div
                                        layoutId="nav-active"
                                        className="absolute right-4 bottom-0 left-4 h-1 bg-primary"
                                    />
                                )} */}
                                <div className="absolute inset-0 -z-10 rounded-lg bg-foreground/5 opacity-0 transition-opacity group-hover:opacity-100" />
                            </button>
                        ))}
                    </div>

                    <div className="relative mt-6 w-full lg:mt-8 lg:pl-0">
                        <div className="overflow-visible">
                            <div className="grid gap-4 py-4 lg:grid-cols-2">
                                {caseStudies.map(
                                    (study: LocalCaseStudy, index: number) => (
                                        <div
                                            key={`${study.id}-${index}`}
                                            className="justify-center"
                                        >
                                            <CaseStudyCard
                                                title={study.title}
                                                image={study.image}
                                                category={study.category}
                                                description={study.description}
                                                slug={study.id.toString()}
                                                onClick={() => {
                                                    {
                                                        router.get(
                                                            showCaseStudy({
                                                                caseStudy:
                                                                    study.id.toString(),
                                                            }).url,
                                                        );
                                                    }
                                                }}
                                            />
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    <Link
                            href={'#'}
                            className="group lg:hidden mt-8 font-base relative flex h-14 items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-8 text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(0,166,244,0.8)]"
                        >
                            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                            <span className="relative z-10">
                                {t('View All Projects')}
                            </span>
                            <LuArrowUpRight
                                className="relative z-10"
                                size={22}
                            />
                    </Link>

                    {/* Navigation Buttons mobile */}
                    {/* <div className="mt-6 flex gap-2 px-6 lg:hidden">
                    <button
                        onClick={scrollPrev}
                        className="cursor-pointer rounded-full border border-white/10 bg-[#00A6F4]/5 p-3 text-white ring-0 outline-0 transition-colors duration-200 hover:border-[#00A6F4] hover:bg-[#00A6F4]/10"
                        aria-label="Previous"
                    >
                        <HiArrowSmallLeft size={24} />
                    </button>
                    <button
                        onClick={scrollNext}
                        className="cursor-pointer rounded-full border border-white/10 bg-[#00A6F4]/5 p-3 text-white ring-0 outline-0 transition-colors duration-200 hover:border-[#00A6F4] hover:bg-[#00A6F4]/10"
                        aria-label="Next"
                    >
                        <HiArrowSmallRight size={24} />
                    </button>
                </div> */}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
