import { cn } from '@/lib/utils';

interface NlogaLogoProps {
    className?: string;
    withTagline?: boolean;
}

const NlogaLogo = ({ className, withTagline = false }: NlogaLogoProps) => {
    return (
        <span className={cn('flex items-center gap-2.5', className)}>
            <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-primary to-purple-500 text-white shadow-lg shadow-primary/25">
                <span className="text-lg font-black tracking-tighter">N</span>
                <span className="absolute -right-1 -bottom-1 size-3 rounded-full bg-white/25" />
            </span>
            <span className="flex flex-col leading-none">
                <span className="text-lg font-black tracking-[0.18em] text-foreground">
                    NLOGA
                </span>
                {withTagline && (
                    <span className="mt-1.5 text-[9px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
                        Digital · Design · Technology
                    </span>
                )}
            </span>
        </span>
    );
};

export default NlogaLogo;
