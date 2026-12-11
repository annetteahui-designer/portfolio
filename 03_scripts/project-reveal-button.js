(function () {
    // Toggle button -- data-reveal-target names the id of an element to show/hide, with
    // data-reveal-label/data-reveal-label-less naming the text to swap between (defaults to
    // "See more"/"Show less") and the icon flipping between expand_more and expand_less.
    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('[data-reveal-target]').forEach(function (button) {
            var target = document.getElementById(button.getAttribute('data-reveal-target'));
            var icon = button.querySelector('.material-symbols-outlined');
            var labelMore = button.getAttribute('data-reveal-label') || 'See more';
            var labelLess = button.getAttribute('data-reveal-label-less') || 'Show less';

            if (!target || !icon) {
                return;
            }

            var textNode = Array.prototype.filter.call(button.childNodes, function (node) {
                return node.nodeType === Node.TEXT_NODE && node.textContent.trim();
            })[0];

            if (!textNode) {
                return;
            }

            button.setAttribute('aria-expanded', 'false');

            button.addEventListener('click', function () {
                var expanded = target.hidden;
                target.hidden = !expanded;
                button.setAttribute('aria-expanded', String(expanded));
                textNode.textContent = expanded ? labelLess : labelMore;
                icon.textContent = expanded ? 'expand_less' : 'expand_more';
            });
        });
    });
})();
