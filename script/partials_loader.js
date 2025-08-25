loadPartial('partials/window-controlbar.html', 'window-controlbar-container');
loadPartial('partials/header.html', 'header-container');
loadPartial('partials/footer.html', 'footer-container');

loadPartial('partials/content/content-header.html', 'content-header-container');
loadPartial('partials/content/content-body.html', 'content-body-container');
loadPartial('partials/content/content-footer.html', 'content-footer-container');

loadPartial('partials/sidebar/sidebar-header.html', 'sidebar-header-container');
loadPartial('partials/sidebar/sidebar-body.html', 'sidebar-body-container');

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
