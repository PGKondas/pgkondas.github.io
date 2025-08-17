loadPartial('partials/window-controlbar.html', 'window-controlbar-container');
loadPartial('partials/header.html', 'header-container');
loadPartial('partials/content.html', 'content-container');
loadPartial('partials/sidebar.html', 'sidebar-container');
loadPartial('partials/footer.html', 'footer-container');


function loadPartial(filePath, targetId) {
    fetch(filePath)
        .then(response => {
            if (!response.ok) throw new Error(`Failed to load ${filePath}`);
            return response.text();
        })
        .then(html => {
            document.getElementById(targetId).innerHTML = html;
        })
        .catch(err => console.error(err));
}

