const find = selector => document.querySelector(selector);
const slider = find('[type=range]');
const fallback = find('[readonly]');
const statusMessage = find('[role=status]');
const link = () => permalink(location.href, slider.value);

function reveal(value, save = true) {
  slider.value = value;
  slider.setAttribute('aria-valuetext', value + '% sunlit, ' + (100 - value) + '% dark');
  find('.scene').style.setProperty('--split', value + '%');
  fallback.hidden = true;
  statusMessage.textContent = '';
  if (save) history.replaceState(null, '', link());
}

function restore() {
  reveal(position(location.hash), false);
}
restore();
window.addEventListener('hashchange', restore);
slider.oninput = () => reveal(slider.value);
find('#dark').onclick = () => reveal(0);
find('#lit').onclick = () => reveal(100);

async function copy() {
  const url = link();
  try {
    await navigator.clipboard.writeText(url);
    statusMessage.textContent = 'Link copied.';
  } catch {
    fallback.value = url;
    fallback.hidden = false;
    fallback.select();
    statusMessage.textContent = 'Copy the selected link.';
  }
}

find('#share').hidden = !navigator.share;
find('#share').onclick = async () => {
  try {
    await navigator.share({title: document.title, url: link()});
  } catch (error) {
    if (error.name !== 'AbortError') await copy();
  }
};
find('#copy').onclick = copy;
for (const el of [slider, find('.controls'), find('.share')]) el.hidden = false;
