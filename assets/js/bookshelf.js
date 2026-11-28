// Genre filter for the Bookshelf page.
// Each "### Genre" heading and the list under it form one group; a button per
// group shows only that genre, and "All" shows every group.
document.addEventListener('DOMContentLoaded', function () {
  var bar = document.getElementById('genre-filter');
  if (!bar) return;

  var groups = [];
  var headings = bar.parentElement.querySelectorAll('h3');
  for (var i = 0; i < headings.length; i++) {
    var elements = [headings[i]];
    var next = headings[i].nextElementSibling;
    while (next && next.tagName !== 'H3' && next.tagName !== 'SCRIPT') {
      elements.push(next);
      next = next.nextElementSibling;
    }
    groups.push({ name: headings[i].textContent.trim(), elements: elements });
  }

  var buttons = [];
  function show(name) {
    groups.forEach(function (group) {
      var visible = name === 'All' || group.name === name;
      group.elements.forEach(function (el) { el.style.display = visible ? '' : 'none'; });
    });
    buttons.forEach(function (b) { b.classList.toggle('active', b.textContent === name); });
  }

  ['All'].concat(groups.map(function (g) { return g.name; })).forEach(function (name) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', function () { show(name); });
    bar.appendChild(button);
    buttons.push(button);
  });

  show('All');
});
