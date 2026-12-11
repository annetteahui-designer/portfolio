(function () {
    // Opt-in (data-lazy-scroll): an asset-belt starts paused and only starts scrolling once the
    // visitor is about to reach it -- the 300px bottom rootMargin fires the observer a bit
    // before the belt actually enters the viewport, so it's already moving by the time it
    // arrives instead of visibly kicking off mid-scroll. Starts once and stays running; this
    // isn't meant to pause again if the visitor scrolls back up past it.
    document.addEventListener('DOMContentLoaded', function () {
        var belts = document.querySelectorAll('.asset-belt[data-lazy-scroll]');

        if (!belts.length) {
            return;
        }

        if (!('IntersectionObserver' in window)) {
            belts.forEach(function (belt) { belt.classList.add('is-scrolling'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-scrolling');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px 300px 0px' });

        belts.forEach(function (belt) {
            observer.observe(belt);
        });
    });
})();
