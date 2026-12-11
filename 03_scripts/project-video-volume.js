(function () {
    // Mute/unmute button for videos marked data-volume-toggle -- opt-in per video, for the
    // few that carry intentional audio rather than the usual silent decorative loop. Sits in
    // the same .project-video wrapper project-video-toggle.js already creates, on the
    // opposite (left) corner from the play/pause button so the two never collide.
    //
    // Sound is only ever turned on by this button: every qualifying video keeps its muted
    // attribute for autoplay, and nothing here calls .play() or flips .muted except a direct
    // click.
    function addVolumeButton(video) {
        var wrapper = video.closest('.project-video');

        if (!wrapper) {
            return;
        }

        if (wrapper.querySelector(':scope > .project-video__volume')) {
            return;
        }

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'project-video__volume';
        button.setAttribute('data-video-volume', '');
        wrapper.appendChild(button);
    }

    document.addEventListener('DOMContentLoaded', function () {
        // Runs after project-video-toggle.js's own DOMContentLoaded handler (script order in
        // the page puts this file second), so every qualifying video is already wrapped.
        document.querySelectorAll('video[data-volume-toggle]').forEach(addVolumeButton);

        document.querySelectorAll('[data-video-volume]').forEach(function (button) {
            var wrapper = button.closest('.project-video');
            var video = wrapper ? wrapper.querySelector('video') : null;

            if (!video) {
                return;
            }

            function sync() {
                var muted = video.muted;
                button.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">' + (muted ? 'volume_off' : 'volume_up') + '</span>';
                button.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
                button.classList.toggle('is-video-muted', muted);
            }

            button.addEventListener('click', function () {
                video.muted = !video.muted;
                sync();
            });

            sync();
        });
    });
})();
