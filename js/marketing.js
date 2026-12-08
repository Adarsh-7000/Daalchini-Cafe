// Anonymous, in-memory demonstration counters. No network or personal data.
const marketingCounts = Object.create(null);
window.cafeTrack = function(event) {
  marketingCounts[event] = (marketingCounts[event] || 0) + 1;
};
window.cafeMarketingReport = () => ({...marketingCounts});
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  if (link.hasAttribute('data-whatsapp-order')) cafeTrack('delivery_handoff');
  if (link.getAttribute('href') === '#menu') cafeTrack('menu_navigation');
  if (link.href.includes('google.com/maps/search')) cafeTrack('directions_click');
  if (link.href.startsWith('tel:')) cafeTrack('phone_click');
});
const shareButton = document.querySelector('#share-site');
shareButton.addEventListener('click', async () => {
  const url = new URL(location.href); url.hash = ''; url.search = '';
  const status = document.querySelector('#share-status');
  try {
    if (navigator.share) await navigator.share({title:'Daalchini by Mana',url:url.href});
    else if (navigator.clipboard) await navigator.clipboard.writeText(url.href);
    else { status.textContent = url.href; return; }
    cafeTrack('share_action');
    status.textContent = 'Website shared or link copied.';
  } catch (error) { if(error.name !== 'AbortError') status.textContent = url.href; }
});
