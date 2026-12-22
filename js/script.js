document.querySelectorAll('.brand-tile').forEach(function (tile) {
    var video = tile.querySelector('video');
    if (!video) return;

    function start() {
        var p = video.play();
        if (p !== undefined) p.catch(function () {}); // ignore autoplay-blocked errors
    }

    function stop() {
        video.pause();
        video.currentTime = 0;
    }

    tile.addEventListener('mouseenter', start);   // mouse over
    tile.addEventListener('mouseleave', stop);    // mouse out
    tile.addEventListener('focus', start);        // keyboard Tab
    tile.addEventListener('blur', stop);
    tile.addEventListener('touchstart', start, { passive: true }); // phones
});