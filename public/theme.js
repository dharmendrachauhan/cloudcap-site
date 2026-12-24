// Applies the saved theme before first paint. Jade dark is the default (no attribute).
try { var t = localStorage.getItem("cc-theme"); if (t === "classic" || t === "jade-light") document.documentElement.setAttribute("data-theme", t); } catch (e) {}
