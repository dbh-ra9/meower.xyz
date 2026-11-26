// Is anyone there?
// Oh...
// Hi https://open.spotify.com/track/1JY6B9ILvmRla2IKKRZvnH

// the code behind layout.js
// I tried to organize this, not like anyone's looking

var UI = {
    create: function (kind, parent, classList) {
        const el = document.createElement(kind);
        if (typeof classList === 'string') {
            el.classList = classList;
        }

        if (parent instanceof Element) {
            parent.appendChild(el);
        }

        return el;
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
    }
}