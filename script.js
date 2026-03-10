// ===== COUNTDOWN TIMER =====
function updateTimer() {
    var today = new Date();
    var d = 6 - today.getDay();
    if (d < 0) d = 6;
    var h = 23 - today.getHours();
    var m = 59 - today.getMinutes();
    var s = 59 - today.getSeconds();

    // Format with leading zeros
    var dd = d < 10 ? '0' + d : d;
    var hh = h < 10 ? '0' + h : h;
    var mm = m < 10 ? '0' + m : m;
    var ss = s < 10 ? '0' + s : s;

    // Main timer
    var daysEls = document.querySelectorAll('.days');
    var hrsEls = document.querySelectorAll('.hrs');
    var minsEls = document.querySelectorAll('.mins');
    var secsEls = document.querySelectorAll('.secs');

    daysEls.forEach(function(el) { el.textContent = dd; });
    hrsEls.forEach(function(el) { el.textContent = hh; });
    minsEls.forEach(function(el) { el.textContent = mm; });
    secsEls.forEach(function(el) { el.textContent = ss; });

    // Banner timer (time-2 class)
    var daysEls2 = document.querySelectorAll('.time-2.days');
    var hrsEls2 = document.querySelectorAll('.time-2.hrs');
    var minsEls2 = document.querySelectorAll('.time-2.mins');
    var secsEls2 = document.querySelectorAll('.time-2.secs');

    daysEls2.forEach(function(el) { el.textContent = dd; });
    hrsEls2.forEach(function(el) { el.textContent = hh; });
    minsEls2.forEach(function(el) { el.textContent = mm; });
    secsEls2.forEach(function(el) { el.textContent = ss; });
}

// Update timer every second
updateTimer();
setInterval(updateTimer, 1000);

// ===== STICKY BANNER SHOW/HIDE =====
var stickyBanner = document.querySelector('.section_banner');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 800) {
        stickyBanner.style.display = 'block';
    } else {
        stickyBanner.style.display = 'none';
    }
});

// ===== FAQ ACCORDION =====
var accordionItems = document.querySelectorAll('.accordion-item-wrapper');

accordionItems.forEach(function(item) {
    item.addEventListener('click', function() {
        // Close all others
        accordionItems.forEach(function(otherItem) {
            if (otherItem !== item) {
                otherItem.classList.remove('is-open');
            }
        });
        // Toggle this one
        item.classList.toggle('is-open');
    });
});

// ===== SCROLL REVEAL ANIMATION =====
function revealOnScroll() {
    var reveals = document.querySelectorAll('.reveal');
    reveals.forEach(function(el) {
        var windowHeight = window.innerHeight;
        var elementTop = el.getBoundingClientRect().top;
        var revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('is-visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== VERTICAL TIMELINE ANIMATION (Inside Section) =====
function animateTimeline() {
    var timeline = document.querySelector('.timeline');
    if (!timeline) return;

    var lineFill = document.querySelector('.timeline_line-fill');
    var dot = document.querySelector('.timeline_dot');
    if (!lineFill || !dot) return;

    var timelineRect = timeline.getBoundingClientRect();
    var windowHeight = window.innerHeight;
    var timelineTop = timelineRect.top;
    var timelineHeight = timelineRect.height;

    // Don't animate if timeline isn't on screen
    if (timelineTop >= windowHeight) {
        lineFill.style.height = '0%';
        dot.style.top = '0%';
        return;
    }

    if (timelineTop + timelineHeight <= 0) {
        lineFill.style.height = '100%';
        dot.style.top = '100%';
        return;
    }

    // The dot position is based on where the middle of the screen crosses the timeline
    // When the top of the timeline reaches the center of the viewport, progress = 0
    // When the bottom of the timeline reaches the center, progress = 1
    var viewportCenter = windowHeight * 0.45;
    var scrolled = viewportCenter - timelineTop;
    var progress = scrolled / timelineHeight;
    progress = Math.min(Math.max(progress, 0), 1);

    lineFill.style.height = (progress * 100) + '%';
    dot.style.top = (progress * 100) + '%';
}

// Use requestAnimationFrame for smoother animation
var ticking = false;
window.addEventListener('scroll', function() {
    if (!ticking) {
        window.requestAnimationFrame(function() {
            animateTimeline();
            ticking = false;
        });
        ticking = true;
    }
});
window.addEventListener('load', animateTimeline);

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
