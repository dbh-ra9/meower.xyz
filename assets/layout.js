
const urlParams = new URLSearchParams(window.location.search);

// most of this check is AI
if (urlParams.get('professional') === "true") {
    document.body.classList.add('professional');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    localStorage.setItem("professional", tomorrow.getTime());
} else {
    const check = localStorage.getItem("professional");

    if (check && Date.now() < check) {
        document.body.classList.add("professional");
    } else {
        localStorage.removeItem("professional");
    }
}

var components = {
    main: function (parent) {
        const mainContainer = UI.view(document.body, "home");

        const top_bar = UI.view(mainContainer);

        // header... I'd create seperate functions for these, but why bother? one use, 3-4 lines
        const header = UI.view(top_bar, "home-header");
        UI.text("dbh_ra9's website", header, "header");
        const el = UI.text("I make and break things for fun. Read my posts if you want, go to the links below, or ", header);
        const link = UI.button("leave your mark here.", el, "link-btn");

        const main_container = UI.view(mainContainer, "home-container");

        // OKAY... THIS is where we need pieces.

        function links(link_json) {
            const links_cont = UI.view(header);
            links_cont.style.flexGrow = "0";

            link_json.forEach(element => {
                UI.link(element.name, links_cont, undefined, element.href);
            });
        }

        const urlParams = new URLSearchParams(window.location.search);
        const blogp = urlParams.get('blog');

        function projects(blog_json) {
            // same thing as blog, just with a different name LOL
            const blog_cont = UI.view(main_container, "home-cont-sub");
            UI.text("Projects", blog_cont, "dashed-bottom");
            blog_cont.innerHTML += `<p style="color: var(--font-color-secondary);">Welcome to the void. Got something in the works, though...</p>`;
            const list = UI.create("ul", blog_cont);
            blog_json.forEach(element => {
                if (element.tag !== "hidden") {
                    const li = UI.create("li", list);
                    li.style.cursor = "pointer";
                    const container = UI.link(undefined, li, undefined, element.href);
                    container.style.display = "flex";
                    container.style.flexDirection = "row";
                    //const container = UI.create("div", link);
                    const left = UI.create("span", container);
                    left.innerText = element.title;
                    left.style.flexGrow = "1";
                    const right = UI.create("span", container);
                    right.style = `
                    flex-grow: 0;
                    text-align: right;
                    color: var(--font-color-secondary);
                `
                    const date = new Date(element.date);
                    right.innerText = date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                    });
                    li.addEventListener("click", function () {
                        components.blog(element.path, left, element.title);
                    });
                    if (blogp === element.title) {
                        components.blog(element.path, left, element.title);
                    }
                }
            });
        }

        function blog(blog_json) {
            const blog_cont = UI.view(main_container, "home-cont-sub");
            UI.text("Blog", blog_cont, "dashed-bottom");
            const list = UI.create("ul", blog_cont);
            blog_json.forEach(element => {
                const li = UI.create("li", list);
                li.style.cursor = "pointer";
                const container = UI.link(undefined, li, undefined, element.href);
                container.style.display = "flex";
                container.style.flexDirection = "row";
                //const container = UI.create("div", link);
                const left = UI.create("span", container);
                left.innerText = element.title;
                const tag = UI.create("span", left);
                tag.style.color = "var(--font-color-secondary)";
                tag.innerText = " " + element.tag;
                left.style.flexGrow = "1";
                const right = UI.create("span", container);
                right.style = `
                    flex-grow: 0;
                    text-align: right;
                    color: var(--font-color-secondary);
                `
                const date = new Date(element.date);
                right.innerText = date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                });
                li.addEventListener("click", function () {
                    components.blog(element.path, left, element.title);
                });
                if (blogp === element.title) {
                    components.blog(element.path, left, element.title);
                }
            });
        }

        async function fetchD() {
            const data = await fetch("./dynamic/schema.json");
            const text = await data.text();
            const json_data = JSON.parse(text);
            console.log(json_data)
            links(json_data.links); projects(json_data.projects); blog(json_data.blogs);
        }

        fetchD();
        //infinite_love_without_fufillment();
    },
    blog: async function (src, btn, title) {
        let btnTxt;
        let ancient = false;
        if (btn) {
            btnTxt = btn.innerHTML;
            btn.innerText = 'loading...';
            btn.disabled = true;
        }

        window.history.replaceState({}, '', `${location.pathname}?blog=${title}`);
        const container_of_everything = UI.view(document.body);
        container_of_everything.style.display = "none";
        const blogDiv = UI.view(container_of_everything, 'blog_div');
        const blogDivCont = UI.create('div', blogDiv, 'blog_cont');
        const blog = urlParams.get('blog');

        // check if userAgent is ancient (2020/below)
        // UserAgent check is 100% AI lmao
        if (navigator.userAgent.includes("MSIE ") || navigator.userAgent.includes("Trident/") || navigator.userAgent.includes("Edge/") || navigator.userAgent.includes("UCBrowser/") || navigator.userAgent.includes("Opera Mini/") || (navigator.userAgent.includes("Android ") && parseInt(navigator.userAgent.split("Android ")[1]) < 10) || (navigator.userAgent.includes("iPhone OS ") && parseInt(navigator.userAgent.split("iPhone OS ")[1]) < 13) || (navigator.userAgent.includes("Mac OS X 10_") && parseInt(navigator.userAgent.split("Mac OS X 10_")[1].split("_")[0]) < 15)) {
            const test = await fetch(src);
            const text = await test.text();
            blogDivCont.innerText = `## Your browser is old as hell.
The markdown renderer I use isn't supported in this browser, so we're falling back to raw markdown.
------------------
${text}`;
            ancient = true;
        }

        if (ancient === false) {
            const script = document.createElement("script");
            // From https://cdn.jsdelivr.net/npm/marked/marked.min.js - Nov 28, 2026
            script.src = "./assets/marked.min.js";
            const test = await fetch(src, {
                cache: 'no-store'
            });
            const text = await test.text();
            script.onload = async function () {
                blogDivCont.innerHTML = await marked.parse(text);
            };
            document.head.appendChild(script);
        }

        const blogBar = UI.create('div', blogDiv, 'titlebar-blog');
        const blogBar_left = UI.create("div", blogBar);
        const scrolled_title = UI.create("div", blogBar_left);
        scrolled_title.innerText = title;
        scrolled_title.style.display = "none";
        blogBar_left.style = `flex-grow: 1; text-align: left; justify-content: center; flex-direction: column; display: flex;`
        const blogBar_right = UI.create("div", blogBar);

        const btn2 = UI.button('Close', blogBar_right);
        btn2.addEventListener("click", function () {
            UI.fade(container_of_everything, 150, false);
            if (blog) {
                urlParams.delete('blog');
                window.history.replaceState({}, '', location.pathname);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                btn2.click();
            }
        });

        UI.button(blogBar, 'go to top', function () {
            blogDivCont.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
            });

            blogDiv.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
            });
        });
        if (btn) {
            setTimeout(function () {
                btn.innerHTML = btnTxt;
                btn.disabled = false;
            }, 200);
        }

        let tripped_before_60 = false;
        let tripped_past_60 = false;

        blogDiv.addEventListener('scroll', () => {
            if (blogDiv.scrollTop > 60) {
                if (tripped_past_60 === false) {
                    UI.fade(scrolled_title, 200, true);
                    tripped_past_60 = true;
                } else {
                    tripped_before_60 = false;
                }
            } else {
                if (tripped_before_60 === false) {
                    UI.fade(scrolled_title, 200, false);
                    tripped_before_60 = true;
                } else {
                    tripped_past_60 = false;
                }
            }
        });

        blogDivCont.focus();
        UI.fade(container_of_everything, 150, true);
    }
}

function main() {
    components.main(document.body);
    UI.snow_canvas();
}

main();