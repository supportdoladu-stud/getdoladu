/* КАРУСЕЛЬ СКРІНІВ. Щоб додати кадр, допишіть один рядок у SHOTS:
   ['ім'я-файлу', 'Заголовок.', 'Пояснення.']
   У assets/shots мають лежати: ім'я.jpg, ім'я-1100.webp, ім'я-1700.webp
   Порядок рядків = порядок у каруселі. */
(function () {
    var SHOTS = [
        ['inspector-01', 'One look.', 'Polycount against budget, LODs, pivot, winding and size of the mesh you clicked.'],
        ['3d-view-errors-01', 'See what is broken.', 'Each kind of error gets its own colour on the model, with a count.'],
        ['changelog-audit-01', 'One scan.', 'The project audit: one score, with every check listed under it.'],
        ['changelog-audit-02', 'Fix by group.', 'Naming and pivot problems, each with SHOW, FIX and IGNORE.'],
        ['changelog-audit-03', 'One button.', 'Normals and mesh errors per file, and FIX ALL DETECTED ISSUES.'],
        ['3d-view-uv-01', 'Audit the UVs.', 'Problem faces counted by kind, lit on the layout and on the model.'],
        ['3d-view-uv-02', 'Unwrap.', 'Relax, straighten, orient and optimize beside the layout.'],
        ['3d-view-bake-01', 'Bake.', 'High-poly detail into finished maps.'],
        ['inspector-02', 'Textures too.', 'Resolution, power of two, colour space and texture health.'],
        ['project-tools-01', 'Ready to deliver?', 'The export checklist scores a delivery and checks the folder structure.'],
        ['project-tools-03', 'Convert.', 'Texture sets, map and format converters, batch pivot fix.'],
        ['ue-02', 'Unreal names.', 'Every file checked against the UE5 naming convention, with a fix button.'],
        ['ue-03', 'Collide.', 'Collision checker, Nanite eligibility and a UCX generator.'],
        ['lookdev-02', 'Light it right.', 'Lighting reference values and Macbeth ColorChecker measurement.'],
        ['vfx-03', 'Match the spec.', 'A sequence checked against what the client asked for.'],
        ['moodboard-01', 'One board.', 'Your references, notes and colours in one place.'],
        ['dashboard', 'Where the project stands.', 'Stages, deadline, activity and tasks.']
    ];

    var root = document.querySelector('.tour');
    if (!root) return;
    var stage = root.querySelector('.tour__stage');
    var title = root.querySelector('.tour__title');
    var text = root.querySelector('.tour__text');
    var count = root.querySelector('.tour__count');
    var N = SHOTS.length, at = 0;

    var items = SHOTS.map(function (s, i) {
        var b = 'assets/shots/' + s[0];
        var fig = document.createElement('figure');
        fig.className = 'tour__item';
        var img = document.createElement('img');
        img.alt = 'DoLadu — ' + s[1] + ' ' + s[2];
        img.decoding = 'async';
        img.sizes = '(max-width: 700px) 84vw, 760px';
        var cap = document.createElement('figcaption');
        cap.textContent = s[1] + ' ' + s[2];
        cap.hidden = true;
        fig.appendChild(img);
        fig.appendChild(cap);
        fig.addEventListener('click', function (e) {
            if (i !== at) { e.stopPropagation(); go(i); }
        });
        stage.appendChild(fig);
        return { fig: fig, img: img, base: b };
    });

    function load(it) {
        if (it.img.getAttribute('src')) return;
        it.img.srcset = it.base + '-1100.webp 1100w, ' + it.base + '-1700.webp 1700w';
        it.img.src = it.base + '.jpg';
    }

    var near = false;
    function go(i) {
        at = (i + N) % N;
        items.forEach(function (it, k) {
            var d = k - at;
            if (d > N / 2) d -= N;
            if (d < -N / 2) d += N;
            var a = Math.abs(d), s = d < 0 ? -1 : 1;
            it.fig.style.setProperty('--x', (a ? s * (48 + a * 14) : 0) + '%');
            it.fig.style.setProperty('--z', (-a * 170) + 'px');
            it.fig.style.setProperty('--r', (a ? -s * 38 : 0) + 'deg');
            it.fig.style.zIndex = 10 - a;
            it.fig.classList.toggle('is-on', a === 0);
            it.fig.classList.toggle('is-far', a > 2);
            it.fig.setAttribute('aria-hidden', a ? 'true' : 'false');
            if (near && a <= 3) load(it);
        });
        title.textContent = SHOTS[at][1];
        text.textContent = SHOTS[at][2];
        count.textContent = (at + 1) + ' / ' + N;
    }

    root.querySelector('[data-dir="-1"]').addEventListener('click', function () { go(at - 1); });
    root.querySelector('[data-dir="1"]').addEventListener('click', function () { go(at + 1); });
    root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
    });
    var x0 = null, swiped = false;
    stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; swiped = false; });
    stage.addEventListener('pointerup', function (e) {
        if (x0 === null) return;
        var dx = e.clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) { swiped = true; go(at + (dx < 0 ? 1 : -1)); }
    });
    /* свайп не повинен заразом відкривати знімок на весь екран */
    stage.addEventListener('click', function (e) {
        if (swiped) { e.stopPropagation(); swiped = false; }
    }, true);

    go(0);
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en, ob) {
            if (en[0].isIntersecting) { near = true; go(at); ob.disconnect(); }
        }, { rootMargin: '600px' }).observe(root);
    } else { near = true; go(0); }
})();
