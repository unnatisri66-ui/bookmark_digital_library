const LIBRARY_WHATSAPP = "918318824372";

// Mobile Nav Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Photo Gallery Lightbox
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

if (galleryItems.length && lightbox) {
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const label = item.querySelector(".gallery-label");
      lightboxImg.src = img.src;
      lightboxCaption.textContent = label ? label.textContent : "";
      lightbox.classList.add("open");
    });
  });

  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("open");
  });
}

// Demo Day Registration Form -> Opens WhatsApp with Pre-Filled Details
const demoForm = document.getElementById("demoForm");
if (demoForm) {
  const dateInput = document.getElementById("demoDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const purpose = document.getElementById("studyPurpose").value.trim();
    const slot = document.getElementById("demoSlot").value;
    const date = document.getElementById("demoDate").value;

    const msg =
      `Hello Bookmark Digital Library,%0A` +
      `I would like to pre-book a *Demo Day*:%0A%0A` +
      `• *Name:* ${encodeURIComponent(name)}%0A` +
      `• *Phone:* ${encodeURIComponent(phone)}%0A` +
      `• *Purpose:* ${encodeURIComponent(purpose)}%0A` +
      `• *Preferred Slot:* ${encodeURIComponent(slot)}%0A` +
      `• *Demo Date:* ${encodeURIComponent(date)}`;

    const status = document.getElementById("demoStatus");
    if (status) {
      status.innerHTML = `<div class="notice-box" style="margin-top:16px;">✅ Pre-booking ready for <strong>${name}</strong> on <strong>${date}</strong> (${slot}). Redirecting to WhatsApp...</div>`;
    }

    window.open(`https://wa.me/${LIBRARY_WHATSAPP}?text=${msg}`, "_blank");
  });
}

// Fee Payment Page Logic
// Fee Payment Page Logic (Existing Students)
const copyPayNumBtn = document.getElementById("copyPayNumBtn");
if (copyPayNumBtn) {
  copyPayNumBtn.addEventListener("click", () => {
    const numText = document.getElementById("paymentNumberText").textContent.replace(/\s+/g, "").trim();
    navigator.clipboard.writeText(numText);
    copyPayNumBtn.textContent = "Copied!";
    setTimeout(() => (copyPayNumBtn.textContent = "Copy Number"), 2000);
  });
}

const receiptInput = document.getElementById("receiptScreenshot");
const receiptPreviewWrap = document.getElementById("receiptPreviewWrap");
const receiptPreview = document.getElementById("receiptPreview");

if (receiptInput && receiptPreviewWrap && receiptPreview) {
  receiptInput.addEventListener("change", () => {
    const file = receiptInput.files && receiptInput.files[0];
    if (!file) {
      receiptPreviewWrap.style.display = "none";
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      receiptPreview.src = ev.target.result;
      receiptPreviewWrap.style.display = "block";
    };
    reader.readAsDataURL(file);
  });
}

const paymentForm = document.getElementById("paymentForm");
if (paymentForm) {
  paymentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("payerName").value.trim();
    const phone = document.getElementById("payerPhone").value.trim();
    const seat = document.getElementById("seatNumber").value;
    const file = receiptInput && receiptInput.files && receiptInput.files[0];
    const fileName = file ? file.name : "Receipt screenshot";

    const msg =
      `Hello Bookmark Digital Library,%0A` +
      `Existing student *Monthly Fee Payment* details:%0A%0A` +
      `• *Name:* ${encodeURIComponent(name)}%0A` +
      `• *Phone:* ${encodeURIComponent(phone)}%0A` +
      `• *Seat Number:* ${encodeURIComponent(seat)}%0A` +
      `• *Receipt File:* ${encodeURIComponent(fileName)}%0A` +
      `_(Attaching my fee receipt screenshot now)_`;

    const status = document.getElementById("paymentStatus");
    if (status) {
      status.innerHTML =
        `<div class="notice-box" style="margin-top:16px;">` +
        `Details prepared for <strong>${name}</strong> (<strong>${seat}</strong>). WhatsApp is opening—please attach <strong>${fileName}</strong> in the chat.` +
        `</div>`;
    }

    window.open(`https://wa.me/${LIBRARY_WHATSAPP}?text=${msg}`, "_blank");
  });
}
// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");
    const icon = btn.querySelector("span");
    if (icon) icon.textContent = item.classList.contains("open") ? "−" : "+";
  });
});

// Contact Page Quick Query -> WhatsApp
const contactQueryForm = document.getElementById("contactQueryForm");
if (contactQueryForm) {
  contactQueryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("queryName").value.trim();
    const message = document.getElementById("queryMessage").value.trim();
    const fullText = `Hello Bookmark Digital Library, my name is ${encodeURIComponent(name)}. Query: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${LIBRARY_WHATSAPP}?text=${fullText}`, "_blank");
  });
}