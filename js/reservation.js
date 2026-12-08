const form=document.querySelector('#booking');const date=form.elements.date;const now=new Date();date.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const message=`Hello Daalchini by Mana! I'd like to request a table.\nName: ${d.get('name')}\nGuests: ${d.get('guests')}\nDate: ${d.get('date')}\nTime: ${d.get('time')}\nSpecial request: ${d.get('note')||'None'}\nPlease confirm availability. Thank you!`;document.querySelector('#booking-status').textContent='Opening WhatsApp. Please send the message and wait for confirmation.';window.cafeTrack?.("reservation_handoff");window.open(`https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');});

const bookingName = form.elements.name;
function validateBookingName() { bookingName.setCustomValidity(/\p{L}/u.test(bookingName.value) ? "" : "Please enter a valid name containing letters."); }
bookingName.addEventListener("input", validateBookingName);
bookingName.addEventListener("change", validateBookingName);
