(function () {
    // Generic "See more" button -- data-reveal-target names the id of a hidden element to
    // unhide on click. The button hides itself once clicked; this is a one-way reveal, not a
    // toggle.
    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('[data-reveal-target]').forEach(function (button) {
            var target = document.getElementById(button.getAttribute('data-reveal-target'));

            if (!target) {
                return;
            }

            button.addEventListener('click', function () {
                target.hidden = false;
                button.hidden = true;
            });
        });
    });
})();
