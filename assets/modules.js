// Is anyone there?
// Oh...
// Hi https://open.spotify.com/track/1JY6B9ILvmRla2IKKRZvnH

// the code behind layout.js
// I tried to organize this, not like anyone's looking

var bodyElements = [];
var animating = false;
var UI = {
    create: function (kind, parent, classList) {
        const el = document.createElement(kind);
        if (typeof classList === 'string') {
            el.classList = classList;
        }

        if (parent instanceof Element) {
            parent.appendChild(el);
        }

        // bodyElements.push(el);

        return el;
    },
    fade: function (el, duration, showEl) {
        if (animating === el) return;
        const isHidden = showEl;

        if (isHidden === true) {
            animating = el;
            el.style.display = "block";
            const opacity = '100%';
            el.style.opacity = '0%';
            el.style.transition = `opacity ${duration}ms`;
            requestAnimationFrame(() => el.style.opacity = opacity);

            setTimeout(() => {
                el.style.opacity = '';
                animating = false;
            }, duration);
        } else {
            animating = el;
            el.style.display = "block";
            el.style.opacity = '100%';
            requestAnimationFrame(() => {
                el.style.transition = `opacity ${duration}ms`;
                el.style.opacity = '0';
            });

            setTimeout(function () {
                el.style.display = 'none'
                animating = false;
            }, duration);
        }
    },
    button: function (text, parent, classList) {
        const el = this.create("button", parent, classList);
        if (typeof text === 'string') {
            el.innerText = text;
        }
        return el;
    },
    view: function (parent, classList) {
        const el = this.create("div", parent, classList);
        return el;
    },
    text: function (text, parent, classList) {
        const el = this.create("p", parent, classList);
        if (typeof text === 'string') {
            el.innerText = text;
        }
        return el;
    },
    link: function (title, parent, classList, href) {
        const el = this.create("a", parent, classList);
        if (typeof title === 'string') {
            el.innerText = title;
        }

        if (typeof href === 'string') {
            el.href = href;
            el.target = "_blank";
        }
        return el;
    },
    snow_canvas: function () {
        const canvas = UI.create("canvas", document.body);
        canvas.style = `position: fixed; left: 0px; top: 0px; bottom: 0px; right: 0px; z-index: -1; width: 100%; height: 100%;`;
        /* my first attempt at writing a canvas thing
           I tried to figure out the math myself using randomization, but it was jittery
           I asked AI to make it stop jittering and make all refresh rates have
           the same behavior, and learned why programmers need to know math 
           -  July 13, 2026 */
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        var flakePx = {};

        let last = performance.now();

        function draw(now) {
            // how many "33.33ms frames" have passed; 1 at 30fps, ~0.23 at 144Hz
            // the cap stops flakes teleporting after the tab was in the background
            const dt = Math.min((now - last) / 33.33, 3);
            last = now;

            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            for (let ct = 1; ct <= 500; ct++) {
                if (!flakePx[ct]) {
                    flakePx[ct] = {
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        velocity: Math.random() * 6 + 2,
                        drift: Math.random() * 2 - 1,
                    };
                }
                const f = flakePx[ct];

                f.x += (Math.sin(now / 500 + ct) * 0.2 + f.drift * 0.1) * dt;
                f.y += f.velocity * 0.1 * dt;

                 if (flakePx[ct].y > canvas.height) {
                    flakePx[ct].x = Math.random() * canvas.width;
                    flakePx[ct].y = 0;
                }

                ctx.beginPath();
                ctx.arc(flakePx[ct].x, flakePx[ct].y, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = '#222';
                ctx.fill();
            }

            requestAnimationFrame(draw);
        }


        window.addEventListener("resize", function () {
            ctx.canvas.width = window.innerWidth;
            ctx.canvas.height = window.innerHeight;
        });

        requestAnimationFrame(draw);
    }
}

// lol

const SIDES = ["Right", "Left", "Top", "Bottom"];
const getLightHex = () => '#' + Array.from({ length: 3 }, () =>
    (Math.floor(Math.random() * 128) + 128).toString(16).padStart(2, '0')
).join('');

function infinite_love_without_fufillment() {
    const randomElement = bodyElements[Math.floor(Math.random() * bodyElements.length)];
    const styles = getComputedStyle(randomElement);
    const sides = SIDES.filter(s => parseFloat(styles[`border${s}Width`]) > 0);

    if (sides.length) {
        const winner = sides[Math.floor(Math.random() * sides.length)];
        randomElement.style[`border${winner}Color`] = getLightHex();
        setTimeout(function () {
            randomElement.style[`border${winner}Color`] = "rgb(0, 0, 0, 0)";
        }, 500);
    }

    setTimeout(infinite_love_without_fufillment, Math.floor(Math.random() * 300) + 200);
}