import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import React from 'react';
import { GoDotFill } from 'react-icons/go';
import { LuArrowUp, LuArrowUpRight } from 'react-icons/lu';

interface ServiceCardProps {
    service: {
        id: number;
        title: string;
        description: string;
        subTitle: string;
        icon: any;
        features: any;
    };
}

const ServiceCard = ({ service }: ServiceCardProps) => {
    return (
        <motion.div className="group relative h-full lg:min-h-[100px]">
            <div className="relative grid h-full w-full border-y border-border transition-all duration-700">
                {/* Front Face */}
                <div className="relative col-start-1 row-start-1 py-8 backface-hidden">
                    {/* <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl" /> */}

                    <div className="relative flex h-full flex-col items-start gap-6">
                        <div className="lg:grid grid-cols-12">
                            <div className="col-span-5 flex gap-4 px-4">
                                {/* <span className="flex shrink-0 text-primary">
                                    {service.icon}
                                </span> */}
                                <h4 className="my-auto text-3xl font-medium text-foreground opacity-90">
                                    {service.title}
                                </h4>
                            </div>
                            <div className="col-span-5 flex px-4">
                                <p className="my-auto text-sm leading-relaxed text-muted-foreground">
                                    {service.description}
                                </p>
                            </div>
                            <div className="relative col-span-2 flex w-full justify-end px-4">
                                <Link
                                    href="#"
                                    className={cn(
                                        'z-40 flex size-10 items-center justify-center rounded-full border border-white/10 bg-[#0C1821]/80 text-white shadow-2xl backdrop-blur-xl transition-all duration-500 group-hover:border-primary group-hover:bg-primary hover:text-white hover:brightness-125',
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
                </div>

                {/* Back Face */}
                <div className="relative col-start-1 row-start-1 hidden overflow-hidden rounded-4xl border border-primary/30 bg-linear-to-bl from-card to-card/50 p-8 shadow-[inset_0_0_30px_rgba(0,166,244,0.05)] backface-hidden">
                    <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-purple-500/20 blur-2xl" />

                    <div className="relative flex h-full flex-col items-start gap-6">
                        <div className="space-y-4">
                            <h4 className="text-lg font-bold text-foreground">
                                {service.subTitle}
                            </h4>
                            <ul className="mt-4 space-y-3 text-muted-foreground">
                                {service.features.map(
                                    (feature: any, index: number) => (
                                        <li key={index} className="flex gap-3">
                                            <GoDotFill
                                                size={16}
                                                className="mt-1 shrink-0 text-primary drop-shadow-[0_0_8px_rgba(0,166,244,0.8)]"
                                            />
                                            <p className="text-sm font-medium text-foreground/80">
                                                {feature}
                                            </p>
                                        </li>
                                    ),
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
