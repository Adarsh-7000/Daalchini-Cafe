// Confirm this listed number accepts WhatsApp before publishing.
const cafe = { whatsapp: '917024597321', menu: ['Drinks','North Indian','Sandwiches & burgers','Out of nowhere','Starters','Italian','Soup & dessert'], photos: ['Indoor seating','Food and drinks','Garden seating','Colourful seating','Outdoor corner','Café entrance signage','Bookshelves','Pasta dish','Garden pathway','Penne pasta','Sandwich and fries','Indoor dining','Shared meal','Café seating','Games and seating'] };

document.querySelectorAll("[data-whatsapp-order]").forEach(link => { link.href = `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent("Hello Daalchini by Mana! I’d like to enquire about home delivery.")}`; });
