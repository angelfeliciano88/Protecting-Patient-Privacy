/* ============================================================
   Certificate Generator
   Canvas-based certificate of completion
   ============================================================ */

const CertificateGenerator = (() => {

  function init() {
    const generateBtn = document.getElementById('generateCert');
    const downloadBtn = document.getElementById('downloadCert');

    if (generateBtn) {
      generateBtn.addEventListener('click', generate);
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', download);
    }
  }

  function generate() {
    const nameInput = document.getElementById('learnerName');
    const preview = document.getElementById('certificatePreview');
    const canvas = document.getElementById('certificateCanvas');

    if (!nameInput || !canvas) return;

    const name = nameInput.value.trim();
    if (!name) {
      nameInput.style.borderColor = '#E74C3C';
      nameInput.focus();
      return;
    }

    nameInput.style.borderColor = '';

    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    // Generate unique certificate ID
    const certId = 'GMR-HIPAA-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();

    // Load GMR logo and draw certificate
    const logo = new Image();
    logo.onload = () => drawCertificate(ctx, w, h, name, date, certId, preview, logo);
    logo.onerror = () => drawCertificate(ctx, w, h, name, date, certId, preview, null);
    logo.src = 'images/gmr-logo.png';
  }

  function drawCertificate(ctx, w, h, name, date, certId, preview, logo) {
    // ---- Background ----
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    // Border
    ctx.strokeStyle = '#004987';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    // Inner border
    ctx.strokeStyle = '#DF1930';
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 30, w - 60, h - 60);

    // ---- Top decorative bar ----
    ctx.fillStyle = '#004987';
    ctx.fillRect(40, 40, w - 80, 8);

    // ---- GMR Logo ----
    ctx.textAlign = 'center';
    if (logo) {
      const logoH = 40;
      const logoW = logo.width * (logoH / logo.height);
      ctx.drawImage(logo, (w - logoW) / 2, 58, logoW, logoH);
    } else {
      ctx.fillStyle = '#004987';
      ctx.font = 'bold 16px Montserrat, sans-serif';
      ctx.fillText('GLOBAL MEDICAL RESPONSE', w / 2, 85);
    }

    // ---- Certificate of Completion ----
    ctx.fillStyle = '#DF1930';
    ctx.font = 'bold 36px Montserrat, sans-serif';
    ctx.fillText('Certificate of Completion', w / 2, 140);

    // ---- Decorative line ----
    ctx.strokeStyle = '#dfe6e9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(200, 160);
    ctx.lineTo(w - 200, 160);
    ctx.stroke();

    // ---- This certifies that ----
    ctx.fillStyle = '#58595B';
    ctx.font = '16px Montserrat, sans-serif';
    ctx.fillText('This certifies that', w / 2, 210);

    // ---- Name ----
    ctx.fillStyle = '#004987';
    ctx.font = 'bold 40px Montserrat, sans-serif';
    ctx.fillText(name, w / 2, 265);

    // ---- Underline for name ----
    const nameWidth = ctx.measureText(name).width;
    ctx.strokeStyle = '#004987';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo((w - nameWidth) / 2 - 20, 278);
    ctx.lineTo((w + nameWidth) / 2 + 20, 278);
    ctx.stroke();

    // ---- Role (if selected) ----
    const role = typeof ProgressTracker !== 'undefined' ? ProgressTracker.getRole() : '';
    if (role) {
      const roleNames = { paramedic: 'Paramedic', emt: 'EMT', dispatcher: 'Dispatcher', admin: 'Administrative / Billing' };
      ctx.fillStyle = '#58595B';
      ctx.font = '14px Montserrat, sans-serif';
      ctx.fillText(roleNames[role] || role, w / 2, 298);
    }

    // ---- Has successfully completed ----
    ctx.fillStyle = '#58595B';
    ctx.font = '16px Montserrat, sans-serif';
    ctx.fillText('has successfully completed', w / 2, 320);

    // ---- Course title ----
    ctx.fillStyle = '#222222';
    ctx.font = 'bold 22px Montserrat, sans-serif';
    ctx.fillText('Protecting Patient Privacy:', w / 2, 365);
    ctx.fillText('HIPAA & PHI Essentials for EMS Professionals', w / 2, 395);

    // ---- Completion statement ----
    ctx.fillStyle = '#58595B';
    ctx.font = '15px Montserrat, sans-serif';
    ctx.fillText('and has demonstrated knowledge of HIPAA privacy requirements', w / 2, 435);
    ctx.fillText('for Emergency Medical Services professionals.', w / 2, 458);

    // ---- Date ----
    ctx.fillStyle = '#222222';
    ctx.font = '16px Montserrat, sans-serif';
    ctx.fillText(`Completed: ${date}`, w / 2, 505);

    // ---- Signature lines ----
    // Left signature
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(160, 585);
    ctx.lineTo(380, 585);
    ctx.stroke();

    ctx.fillStyle = '#58595B';
    ctx.font = '12px Montserrat, sans-serif';
    ctx.fillText('Training Administrator', 270, 605);

    // Right signature
    ctx.beginPath();
    ctx.moveTo(w - 380, 585);
    ctx.lineTo(w - 160, 585);
    ctx.stroke();

    ctx.fillText('Compliance Officer', w - 270, 605);

    // ---- Bottom decorative bar ----
    ctx.fillStyle = '#DF1930';
    ctx.fillRect(40, h - 48, w - 80, 8);

    // ---- Certificate ID ----
    ctx.fillStyle = '#A6A7A9';
    ctx.font = '11px Montserrat, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Certificate ID: ${certId}`, 45, h - 72);

    // ---- Footer ----
    ctx.textAlign = 'center';
    ctx.fillText('This certificate documents completion of a digital training module. It is not an official credential or certification.', w / 2, h - 55);

    // Show preview
    if (preview) preview.classList.remove('hidden');
  }

  function download() {
    const canvas = document.getElementById('certificateCanvas');
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'HIPAA_Training_Certificate.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  return { init };
})();
