const MOBILE_BREAKPOINT = 768;

export class IsMobile {
    current = $state<boolean>(false);

    constructor() {
        $effect(() => {
            const checkIsMobile = () => {
                this.current = window.innerWidth < MOBILE_BREAKPOINT;
            };
            checkIsMobile();
            window.addEventListener('resize', checkIsMobile);
            return () => {
                window.removeEventListener('resize', checkIsMobile);
            };
        });
    }
}