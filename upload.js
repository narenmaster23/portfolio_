// ---------- IMAGE UPLOAD ----------
document.getElementById("uploadImageBtn").addEventListener("click", function () {
  const imageInput = document.getElementById("imageInput");
  const imagePreview = document.getElementById("imagePreview");
  imagePreview.innerHTML = "";

  if (imageInput.files.length === 0) {
    alert("Please select at least one image to upload!");
    return;
  }

  for (const file of imageInput.files) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.createElement("img");
      img.src = e.target.result;
      imagePreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
});

// ---------- CERTIFICATE UPLOAD ----------
document.getElementById("uploadCertBtn").addEventListener("click", function () {
  const certInput = document.getElementById("certInput");
  const certPreview = document.getElementById("certPreview");
  certPreview.innerHTML = "";

  if (certInput.files.length === 0) {
    alert("Please select at least one certificate image to upload!");
    return;
  }

  for (const file of certInput.files) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.createElement("img");
      img.src = e.target.result;
      certPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
});
