// Loaded by help.html (not the app). A home-screen icon added from help.html opens help.html, so a student who
// followed the install steps on that page got an icon that opens Help. If this page was opened that way (standalone,
// with no link that led here), go to the app instead. This rescues old icons that open as their own app (iOS 26's "Open as Web App", a computer's
// "install page as app"). Older icons that open in a browser tab look like a normal visit, so they still show Help,
// whose install steps now link straight to the app.
(function () {
  try {
    var standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    if (standalone && !document.referrer) location.replace('app/');
  } catch (e) { }
})();
