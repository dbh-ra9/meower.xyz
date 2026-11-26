var components = {
    main: function (parent) {
        const mainContainer = UI.view(document.body, "home");

        const top_bar = UI.view(mainContainer);

        // header... I'd create seperate functions for these, but why bother? one use, 3-4 lines
        const header = UI.view(top_bar);
        UI.text("dbh_ra9's website", header);

        const links = UI.view(top_bar);
    }
}

function main() {
    components.main(document.body);
}

main();