// Wishlist state management with localStorage — global version
const WISHLIST_KEY = 'roktheory_wishlist';

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(wishlist) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
}

window.toggleWishlist = function(productId) {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }
  saveWishlist(wishlist);
  return index === -1;
};

window.isInWishlist = function(productId) {
  return getWishlist().includes(productId);
};

window.getWishlistItems = function() {
  return getWishlist();
};
