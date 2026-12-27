const val = id => {
  const input = document.getElementById(id);
  if (input.value.trim() === '') return NaN;
  return Number(input.value);
};
const money=n=>n.toLocaleString('tr-TR',{style:'currency',currency:'TRY'});
function discountCalc(){let p=val('price'),d=val('discount');let out=document.getElementById('discountResult');out.textContent=(!Number.isFinite(p)||!Number.isFinite(d)||p<0||d<0||d>100)?'Geçerli bir fiyat ve %0–100 arasında indirim gir.':'İndirimli fiyat: '+money(p*(1-d/100))+' · Kazanç: '+money(p*d/100)}
function vatCalc(){
  let p=val('base'),v=val('vat');
  let out=document.getElementById('vatResult');

  out.textContent=(!Number.isFinite(p)||!Number.isFinite(v)||p<0||v<0||v>100)
  ? 'Geçerli değerler gir.'
  : 'KDV: '+money(p*v/100)+' · KDV dahil: '+money(p*(1+v/100));
}
function percentCalc(){
  let a=val('number'),b=val('percent');
  let out=document.getElementById('percentResult');

  out.textContent=(!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<0)
  ? 'Geçerli değerler gir.'
  : 'Sonuç: '+money(a*b/100);
}
function fuelCalc(){
  let d=val('distance'),c=val('consumption'),p=val('fuelPrice');
  let out=document.getElementById('fuelResult');

  out.textContent=(!Number.isFinite(d)||!Number.isFinite(c)||!Number.isFinite(p)||d<0||c<0||p<0)
  ? 'Geçerli değerler gir.'
  : 'Yaklaşık maliyet: '+money(d*c/100*p)+' · Yakıt: '+(d*c/100).toLocaleString('tr-TR',{maximumFractionDigits:2})+' L';
}

function examCalc() {
  const vize = Number(document.getElementById("vize").value);
  const finalNotu = Number(document.getElementById("final").value);
  const sonuc = document.getElementById("examResult");

  if (document.getElementById("vize").value === "" ||
      document.getElementById("final").value === "" ||
      !Number.isFinite(vize) || !Number.isFinite(finalNotu) ||
      vize < 0 || vize > 100 || finalNotu < 0 || finalNotu > 100) {
    sonuc.textContent = "0-100 arasında geçerli notlar gir.";
    return;
  }

  const ortalama = vize * 0.4 + finalNotu * 0.6;
  sonuc.textContent = "Dönem notun: " + ortalama.toFixed(2);
}

function neededFinalCalc() {
  const vize = Number(document.getElementById("midterm").value);
  const gecme = Number(document.getElementById("passGrade").value);
  const sonuc = document.getElementById("neededFinalResult");

  if (document.getElementById("midterm").value === "" ||
      document.getElementById("passGrade").value === "" ||
      !Number.isFinite(vize) || !Number.isFinite(gecme) ||
      vize < 0 || vize > 100 || gecme < 0 || gecme > 100) {
    sonuc.textContent = "0-100 arasında geçerli notlar gir.";
    return;
  }

  const gereken = (gecme - vize * 0.4) / 0.6;

  if (gereken <= 0) {
    sonuc.textContent = "Hedef notuna zaten ulaştın.";
  } else if (gereken > 100) {
    sonuc.textContent = "Bu hedefe ulaşmak için final notu yeterli değil.";
  } else {
    sonuc.textContent = "Gereken final notu: " + Math.ceil(gereken);
  }
}
function averageCalc() {
  const notlar = [
    document.getElementById("grade1").value,
    document.getElementById("grade2").value,
    document.getElementById("grade3").value
  ];

  const sonuc = document.getElementById("averageResult");
  const sayilar = notlar.map(Number);

  if (notlar.some(n => n.trim() === "") ||
      sayilar.some(n => !Number.isFinite(n) || n < 0 || n > 100)) {
    sonuc.textContent = "Üç derse de 0-100 arasında not gir.";
    return;
  }

  const ortalama = sayilar.reduce((toplam, not) => toplam + not, 0) / 3;
  sonuc.textContent = "Not ortalaman: " + ortalama.toFixed(2);
}
let activeCategory = 'all';

function updateTools() {
  const q = document.getElementById('search').value.toLocaleLowerCase('tr');
  const tools = document.querySelectorAll('.tool');
  let firstMatch = null;

  tools.forEach(tool => {
    const category = tool.dataset.category;
    const content = (tool.dataset.search || tool.innerText).toLocaleLowerCase('tr');
    

    const categoryMatch = activeCategory === 'all' || category === activeCategory;
    const searchMatch = content.includes(q);
    
    const visible = categoryMatch && searchMatch;

    tool.style.display = visible ? 'block' : 'none';

    if (visible && !firstMatch) {
      firstMatch = tool;
    }
  });

  return firstMatch;
}

function searchTools() {
  const firstMatch = updateTools();

  if (firstMatch) {
    firstMatch.closest('section').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

function filterCategory(category) {
  activeCategory = category;
  updateTools();

  document.querySelectorAll('.categories button').forEach(button => {
    button.classList.remove('active');
    if (button.getAttribute('onclick').includes(`'${category}'`)) {
      button.classList.add('active');
    }
  });

  document.getElementById('araclar').scrollIntoView({
    behavior: 'smooth'
  });
 }
function clearExam() {
  document.getElementById("vize").value = "";
  document.getElementById("final").value = "";
  document.getElementById("examResult").textContent = "";
}

function clearNeededFinal() {
  document.getElementById("midterm").value = "";
  document.getElementById("passGrade").value = "";
  document.getElementById("neededFinalResult").textContent = "";
}

function clearAverage() {
  document.getElementById("grade1").value = "";
  document.getElementById("grade2").value = "";
  document.getElementById("grade3").value = "";
  document.getElementById("averageResult").textContent = "";
}

function clearDiscount() {
  document.getElementById("price").value = "";
  document.getElementById("discount").value = "";
  document.getElementById("discountResult").textContent = "";
}

function clearVat() {
  document.getElementById("base").value = "";
  document.getElementById("vat").value = "20";
  document.getElementById("vatResult").textContent = "";
}

function clearPercent() {
  document.getElementById("number").value = "";
  document.getElementById("percent").value = "";
  document.getElementById("percentResult").textContent = "";
}

function clearFuel() {
  document.getElementById("distance").value = "";
  document.getElementById("consumption").value = "";
  document.getElementById("fuelPrice").value = "";
  document.getElementById("fuelResult").textContent = "";
}

function compareProducts() {
  const p1 = Number(document.getElementById("product1Price").value);
  const a1 = Number(document.getElementById("product1Amount").value);
  const p2 = Number(document.getElementById("product2Price").value);
  const a2 = Number(document.getElementById("product2Amount").value);

  const u1 = document.getElementById("product1Unit").value;
  const u2 = document.getElementById("product2Unit").value;
  const result = document.getElementById("productResult");

  if (
    document.getElementById("product1Price").value.trim() === "" ||
    document.getElementById("product1Amount").value.trim() === "" ||
    document.getElementById("product2Price").value.trim() === "" ||
    document.getElementById("product2Amount").value.trim() === "" ||
    ![p1, a1, p2, a2].every(Number.isFinite) ||
    [p1, p2].some(n => n < 0) ||
    [a1, a2].some(n => n <= 0)
   ) {
    result.textContent = "Geçerli fiyat ve miktarları gir.";
    return;
  }

  const groups = {
    g: "agirlik",
    kg: "agirlik",
    ml: "hacim",
    l: "hacim",
    adet: "adet"
  };

  if (groups[u1] !== groups[u2]) {
    result.textContent = "Farklı ölçü türleri karşılaştırılamaz.";
    return;
  }

  const factors = { g: 1, kg: 1000, ml: 1, l: 1000, adet: 1 };

  const unit1 = p1 / (a1 * factors[u1]);
  const unit2 = p2 / (a2 * factors[u2]);

  const multiplier = groups[u1] === "agirlik" || groups[u1] === "hacim" ? 1000 : 1;
  const label = groups[u1] === "agirlik" ? "kg" :
                groups[u1] === "hacim" ? "L" : "adet";

  const price1 = unit1 * multiplier;
  const price2 = unit2 * multiplier;

  let message = `1. ürün: ${price1.toFixed(2)} TL/${label} | 2. ürün: ${price2.toFixed(2)} TL/${label}. `;

  if (price1 < price2) {
    message += `1. ürün daha ekonomik. ${(price2 - price1).toFixed(2)} TL/${label} tasarruf sağlar.`;
  } else if (price2 < price1) {
    message += `2. ürün daha ekonomik. ${(price1 - price2).toFixed(2)} TL/${label} tasarruf sağlar.`;
  } else {
    message += "İki ürünün birim fiyatı eşit.";
  }

  result.textContent = message;
}

  

function clearProducts() {
  document.getElementById("product1Price").value = "";
  document.getElementById("product1Amount").value = "";
  document.getElementById("product1Unit").value = "g";
  document.getElementById("product2Price").value = "";
  document.getElementById("product2Amount").value = "";
  document.getElementById("product2Unit").value = "g";
  document.getElementById("productResult").textContent = "";
}

function electricityCalc() {
  const power = Number(document.getElementById("devicePower").value);
  const hours = Number(document.getElementById("dailyHours").value);
  const days = Number(document.getElementById("monthlyDays").value);
  const price = Number(document.getElementById("electricityPrice").value);

  const result = document.getElementById("electricityResult");

  if (
    document.getElementById("devicePower").value.trim() === "" ||
    document.getElementById("dailyHours").value.trim() === "" ||
    document.getElementById("monthlyDays").value.trim() === "" ||
    document.getElementById("electricityPrice").value.trim() === "" ||
    ![power, hours, days, price].every(Number.isFinite) ||
    power <= 0 || hours < 0 || hours > 24 ||
    days < 1 || days > 31 || price < 0
  ) {
    result.textContent = "Lütfen geçerli değerler gir.";
    return;
  }

  const monthlyConsumption = (power / 1000) * hours * days;
  const totalCost = monthlyConsumption * price;

  result.textContent =
    "Aylık tüketim: " + monthlyConsumption.toFixed(2) +
    " kWh · Tahmini maliyet: " +
    totalCost.toFixed(2) + " TL";
}

function clearElectricity() {
  document.getElementById("devicePower").value = "";
  document.getElementById("dailyHours").value = "";
  document.getElementById("monthlyDays").value = "";
  document.getElementById("electricityPrice").value = "";
  document.getElementById("electricityResult").textContent = "";
}

function loanCalc() {
  const amount = Number(document.getElementById("loanAmount").value);
  const interestInput = Number(document.getElementById("loanInterest").value);
  const interest = interestInput / 100;
  const months = Number(document.getElementById("loanMonths").value);

  const result = document.getElementById("loanResult");

  if (
    document.getElementById("loanAmount").value.trim() === "" ||
    document.getElementById("loanInterest").value.trim() === "" ||
    document.getElementById("loanMonths").value.trim() === "" ||
    ![amount, interestInput, months].every(Number.isFinite) ||
    amount <= 0 || interestInput < 0 || months <= 0 ||
    !Number.isInteger(months)
  ) {
    result.textContent = "Lütfen geçerli değerler gir.";
    return;
  }

  let monthlyPayment;

  if (interest === 0) {
    monthlyPayment = amount / months;
  } else {
    monthlyPayment =
      amount * interest * Math.pow(1 + interest, months) /
      (Math.pow(1 + interest, months) - 1);
  }

  const totalPayment = monthlyPayment * months;

  result.textContent =
    "Aylık taksit: " +
    monthlyPayment.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) +
    " TL · Toplam geri ödeme: " +
    totalPayment.toLocaleString("tr-TR", { maximumFractionDigits: 2 }) +
    " TL";
  }

function clearLoan() {
  document.getElementById("loanAmount").value = "";
  document.getElementById("loanInterest").value = "";
  document.getElementById("loanMonths").value = "";
  document.getElementById("loanResult").textContent = "";
}

let courses = JSON.parse(localStorage.getItem("pratikCourses")) || [];
function saveSchedule() {
  localStorage.setItem("pratikCourses", JSON.stringify(courses));
}

function addCourse() {
  const name = document.getElementById("courseName").value.trim();
  const day = document.getElementById("courseDay").value;
  const start = document.getElementById("courseStart").value;
  const end = document.getElementById("courseEnd").value;
  const result = document.getElementById("scheduleResult");

  if (!name || !start || !end) {
    result.textContent = "Lütfen ders adını ve saatleri doldur.";
    return;
  }

  if (start >= end) {
    result.textContent = "Bitiş saati başlangıç saatinden sonra olmalı.";
    return;
  }

  const conflict = courses.some(course =>
    course.day === day &&
    start < course.end &&
    end > course.start
  );

  if (conflict) {
    result.textContent = "Bu saatte başka bir dersin zaten var!";
    return;
  }

  courses.push({ name, day, start, end });
  saveSchedule();

  courses.sort((a, b) => {
    const days = [
      "Pazartesi", "Salı", "Çarşamba",
      "Perşembe", "Cuma", "Cumartesi", "Pazar"
    ];

    return days.indexOf(a.day) - days.indexOf(b.day) ||
      a.start.localeCompare(b.start);
  });

  document.getElementById("courseName").value = "";
  document.getElementById("courseStart").value = "";
  document.getElementById("courseEnd").value = "";

  showSchedule();
}


function showSchedule() {
  const result = document.getElementById("scheduleResult");

  if (courses.length === 0) {
    result.innerHTML = "Henüz ders eklenmedi.";
    return;
  }

  const days = [
    "Pazartesi", "Salı", "Çarşamba",
    "Perşembe", "Cuma", "Cumartesi", "Pazar"
  ];

  let html = '<div class="weekly-schedule">';
  html += '<h4>Haftalık Ders Programın</h4>';

  days.forEach(day => {
    const dayCourses = courses
      .map((course, index) => ({ ...course, index }))
      .filter(course => course.day === day)
      .sort((a, b) => a.start.localeCompare(b.start));

    html += '<div class="schedule-day">';
    html += `<h4>${day}</h4>`;

    if (dayCourses.length === 0) {
      html += '<p class="empty-day">Bu gün ders yok.</p>';
    } else {
      dayCourses.forEach(course => {
        html += `
          <div class="schedule-course">
            <div>
              <strong>${escapeScheduleText(course.name)}</strong>
              <p>${course.start} - ${course.end}</p>
            </div>
            <button onclick="removeCourse(${course.index})">Sil</button>
          </div>
        `;
      });
    }

    html += '</div>';
  });

  html += '</div>';
  result.innerHTML = html;
}

function escapeScheduleText(text) {
  return text.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}


function removeCourse(index) {
  courses.splice(index, 1);
  saveSchedule();
  showSchedule();
}

function clearSchedule() {
  courses = [];
  saveSchedule();
  document.getElementById("courseName").value = "";
  document.getElementById("courseStart").value = "";
  document.getElementById("courseEnd").value = "";
  document.getElementById("scheduleResult").textContent = "";
}
showSchedule();

function carCostCalc() {
  const monthlyKm = Number(document.getElementById("carMonthlyKm").value);
  const consumption = Number(document.getElementById("carConsumption").value);
  const fuelPrice = Number(document.getElementById("carFuelPrice").value);
  const maintenance = Number(document.getElementById("carMaintenance").value);
  const insurance = Number(document.getElementById("carInsurance").value);
  const tax = Number(document.getElementById("carTax").value);
  const other = Number(document.getElementById("carOther").value);

  const result = document.getElementById("carCostResult");

  const ids = [
    "carMonthlyKm", "carConsumption", "carFuelPrice",
    "carMaintenance", "carInsurance", "carTax", "carOther"
  ];

  const missing = ids.some(id =>
    document.getElementById(id).value === ""
  );

  const values = [monthlyKm, consumption, fuelPrice, maintenance, insurance, tax, other];

  if (missing || values.some(value => !Number.isFinite(value) || value < 0)) {
    result.textContent = "Lütfen tüm alanlara sıfır veya daha büyük geçerli değerler gir.";
    return;
  }

  const monthlyFuel = (monthlyKm * consumption / 100) * fuelPrice;
  const monthlyFixed = (maintenance + insurance + tax) / 12;
  const monthlyTotal = monthlyFuel + monthlyFixed + other;
  const yearlyTotal = monthlyTotal * 12;
  const yearlyKm = monthlyKm * 12;

  const perKm = yearlyKm > 0 ? yearlyTotal / yearlyKm : 0;

  result.innerHTML = `
    <h4>Araç Maliyet Raporu</h4>
    <p>Aylık yakıt masrafı: ${monthlyFuel.toFixed(2)} TL</p>
    <p>Aylık bakım, sigorta ve vergi payı: ${monthlyFixed.toFixed(2)} TL</p>
    <p>Aylık toplam maliyet: ${monthlyTotal.toFixed(2)} TL</p>
    <p>Yıllık toplam maliyet: ${yearlyTotal.toFixed(2)} TL</p>
    <p>Kilometre başına maliyet: ${perKm.toFixed(2)} TL</p>
  `;
}

function clearCarCost() {
  const ids = [
    "carMonthlyKm", "carConsumption", "carFuelPrice",
    "carMaintenance", "carInsurance", "carTax", "carOther"
  ];

  ids.forEach(id => {
    document.getElementById(id).value = "";
  });

  document.getElementById("carCostResult").textContent = "";
}



function compareTexts() {
  const textOne = document.getElementById("textOne").value;
  const textTwo = document.getElementById("textTwo").value;
  const result = document.getElementById("textCompareResult");

  result.innerHTML = "";

  if (!textOne.trim() || !textTwo.trim()) {
    result.textContent = "Lütfen iki metni de doldur.";
    return;
  }

  const linesOne = textOne.split(/\r?\n/);
  const linesTwo = textTwo.split(/\r?\n/);
  const maxLines = Math.max(linesOne.length, linesTwo.length);

  let differences = 0;

  for (let i = 0; i < maxLines; i++) {
    const first = linesOne[i] ?? "";
    const second = linesTwo[i] ?? "";

    if (first === second) continue;

    differences++;

    const item = document.createElement("div");
    item.style.marginTop = "12px";
    item.style.padding = "12px";
    item.style.background = "rgba(255,255,255,0.05)";
    item.style.borderRadius = "8px";

    const heading = document.createElement("strong");
    heading.textContent = `${i + 1}. satır`;

    function highlightWords(container, current, other, color) {
      const words = current.split(/(\s+)/);
      const otherWords = other.split(/(\s+)/);

      words.forEach((word, index) => {
        if (!word) return;

        if (/\s+/.test(word)) {
          container.appendChild(document.createTextNode(word));
        } else {
          const span = document.createElement("span");
          span.textContent = word;

          if (word !== otherWords[index]) {
            span.style.backgroundColor = color;
            span.style.borderRadius = "3px";
            span.style.padding = "1px 3px";
          }

          container.appendChild(span);
        }
      });
    }

    const firstText = document.createElement("div");
    firstText.appendChild(document.createTextNode("1. Metin: "));
    highlightWords(firstText, first, second, "rgba(255,80,80,0.35)");
    firstText.style.whiteSpace = "pre-wrap";
    firstText.style.overflowWrap = "anywhere";
    firstText.style.marginTop = "8px";

    const secondText = document.createElement("div");
    secondText.appendChild(document.createTextNode("2. Metin: "));
    highlightWords(secondText, second, first, "rgba(50,220,120,0.35)");
    secondText.style.whiteSpace = "pre-wrap";
    secondText.style.overflowWrap = "anywhere";
    secondText.style.marginTop = "8px";

    item.append(heading, firstText, secondText);
    result.appendChild(item);
  }

  if (differences === 0) {
    result.textContent = "İki metin tamamen aynı!";
  } else {
    const summary = document.createElement("h4");
    summary.textContent = `${differences} farklı satır bulundu.`;
    result.prepend(summary);
  }
}



function clearTexts() {
  document.getElementById("textOne").value = "";
  document.getElementById("textTwo").value = "";
  document.getElementById("textCompareResult").textContent = "";
}

let compressedImageUrl = null;

function compressImage() {
  const input = document.getElementById("imageInput");
  const quality = Number(document.getElementById("imageQuality").value);
  const result = document.getElementById("imageResult");
  if (!Number.isFinite(quality) || quality <= 0 || quality > 1) {
  result.textContent = "Geçerli bir sıkıştırma kalitesi seç.";
  return;
 }

  if (!input.files || !input.files[0]) {
    result.textContent = "Önce bir fotoğraf seç.";
    return;
  }

  const file = input.files[0];

  if (!file.type.startsWith("image/")) {
    result.textContent = "Lütfen geçerli bir fotoğraf seç.";
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    const image = new Image();

    image.onload = function() {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      canvas.width = image.width;
      canvas.height = image.height;

      context.drawImage(image, 0, 0);

      canvas.toBlob(function(blob) {
        if (!blob) {
          result.textContent = "Fotoğraf sıkıştırılamadı.";
          return;
        }

        if (compressedImageUrl) {
          URL.revokeObjectURL(compressedImageUrl);
        }

        compressedImageUrl = URL.createObjectURL(blob);

        const originalSize = file.size / 1024;
        const compressedSize = blob.size / 1024;
        const saved = ((file.size - blob.size) / file.size) * 100;

        const download = document.createElement("a");
        download.href = compressedImageUrl;
        download.download = "pratik-sikistirilmis.jpg";
        download.textContent = "Sıkıştırılmış Fotoğrafı İndir";
        download.style.display = "inline-block";
        download.style.marginTop = "12px";

        result.innerHTML = "";

        const info = document.createElement("p");
        info.textContent =
          "Orijinal boyut: " + originalSize.toFixed(2) + " KB";

        const newInfo = document.createElement("p");
        newInfo.textContent =
          "Yeni boyut: " + compressedSize.toFixed(2) + " KB";

        const saving = document.createElement("p");
        saving.textContent = saved > 0
          ? "Boyut azalması: %" + saved.toFixed(1)
          : "Bu ayarlarda dosya boyutu küçülmedi.";

           const preview = document.createElement("img");
           preview.src = compressedImageUrl;
           preview.alt = "Sıkıştırılmış fotoğraf önizlemesi";
           preview.style.display = "block";
           preview.style.maxWidth = "100%";
           preview.style.maxHeight = "250px";
           preview.style.objectFit = "contain";
           preview.style.marginTop = "15px";
           preview.style.borderRadius = "10px";

        result.append(info, newInfo, saving, preview, download);
      }, "image/jpeg", quality);
    };

    image.onerror = function() {
      result.textContent = "Fotoğraf açılamadı.";
    };

    image.src = event.target.result;
  };

  reader.readAsDataURL(file);
}

function clearImage() {
  document.getElementById("imageInput").value = "";
  document.getElementById("imageResult").innerHTML = "";

  if (compressedImageUrl) {
    URL.revokeObjectURL(compressedImageUrl);
    compressedImageUrl = null;
  }
}
let mergedPdfUrl = null;

async function mergePDFs() {
  const input = document.getElementById("pdfInput");
  const result = document.getElementById("pdfResult");

  if (!input.files || input.files.length < 2) {
    result.textContent = "Lütfen en az 2 PDF dosyası seç.";
    return;
  }

  if (typeof PDFLib === "undefined") {
    result.textContent = "PDF kütüphanesi yüklenemedi. İnternet bağlantını kontrol et.";
    return;
  }

  try {
    result.textContent = "PDF dosyaları birleştiriliyor...";

    const mergedPdf = await PDFLib.PDFDocument.create();

    for (const file of input.files) {
      const bytes = await file.arrayBuffer();
      const pdf = await PDFLib.PDFDocument.load(bytes);
      const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

      pages.forEach(page => mergedPdf.addPage(page));
    }

    const mergedBytes = await mergedPdf.save();
    const blob = new Blob([mergedBytes], { type: "application/pdf" });
    if (mergedPdfUrl) URL.revokeObjectURL(mergedPdfUrl);
    mergedPdfUrl = URL.createObjectURL(blob);
    const url = mergedPdfUrl;

    const download = document.createElement("a");
    download.href = url;
    download.download = "pratik-birlestirilmis.pdf";
    download.textContent = "Birleştirilmiş PDF'yi İndir";
    download.style.display = "inline-block";
    download.style.marginTop = "12px";

    result.innerHTML = "";
    result.appendChild(document.createTextNode(
      input.files.length + " PDF başarıyla birleştirildi."
    ));
    result.appendChild(document.createElement("br"));
    result.appendChild(download);

  } catch (error) {
    console.error(error);
    result.textContent = "PDF birleştirme başarısız. Dosyaların geçerli PDF olduğundan emin ol.";
  }
}

function clearPDFs() {
  if (mergedPdfUrl) {
  URL.revokeObjectURL(mergedPdfUrl);
  mergedPdfUrl = null;
 }
  document.getElementById("pdfInput").value = "";
  document.getElementById("pdfResult").innerHTML = "";
}
let splitPdfUrl = null;

async function splitPDF() {
  const input = document.getElementById("splitPdfInput");
  const pagesInput = document.getElementById("splitPdfPages").value.trim();
  const result = document.getElementById("splitPdfResult");

  if (!input.files || !input.files[0]) {
    result.textContent = "Önce bir PDF dosyası seç.";
    return;
  }
  if (typeof PDFLib === "undefined") {
  result.textContent = "PDF kütüphanesi yüklenemedi. İnternet bağlantını kontrol et.";
  return;
}

  if (!pagesInput) {
    result.textContent = "Ayırmak istediğin sayfaları yaz.";
    return;
  }

  try {
    result.textContent = "PDF işleniyor...";

    const bytes = await input.files[0].arrayBuffer();
    const originalPdf = await PDFLib.PDFDocument.load(bytes);
    const totalPages = originalPdf.getPageCount();

    const selectedPages = new Set();

    const parts = pagesInput.split(",");

    for (const part of parts) {
      const range = part.trim().split("-");

      if (range.length > 2 || range.some(value => !/^\d+$/.test(value.trim()))) {
        throw new Error("Sayfa numarası biçimi hatalı.");
      }

      const start = Number(range[0]);
      const end = range.length === 2 ? Number(range[1]) : start;

      if (
        start < 1 ||
        end < start ||
        end > totalPages
      ) {
        throw new Error("Sayfa numaraları PDF sayfa sayısına uygun değil.");
      }

      for (let page = start; page <= end; page++) {
        selectedPages.add(page - 1);
      }
    }

    const newPdf = await PDFLib.PDFDocument.create();
    const pages = [...selectedPages].sort((a, b) => a - b);
    const copiedPages = await newPdf.copyPages(originalPdf, pages);

    copiedPages.forEach(page => newPdf.addPage(page));

    const newBytes = await newPdf.save();
    const blob = new Blob([newBytes], { type: "application/pdf" });
    if (splitPdfUrl) URL.revokeObjectURL(splitPdfUrl);
    splitPdfUrl = URL.createObjectURL(blob);
    const url = splitPdfUrl;

    const download = document.createElement("a");
    download.href = url;
    download.download = "pratik-ayrilmis-sayfalar.pdf";
    download.textContent = "Yeni PDF'yi İndir";
    download.style.display = "inline-block";
    download.style.marginTop = "12px";

    result.innerHTML = "";
    result.appendChild(document.createTextNode(
      pages.length + " sayfa başarıyla ayrıldı. "
    ));
    result.appendChild(download);

  } catch (error) {
    console.error(error);
    result.textContent = error.message || "PDF işlenirken hata oluştu.";
  }
}

function clearSplitPDF() {
  if (splitPdfUrl) {
  URL.revokeObjectURL(splitPdfUrl);
  splitPdfUrl = null;
 }
  document.getElementById("splitPdfInput").value = "";
  document.getElementById("splitPdfPages").value = "";
  document.getElementById("splitPdfResult").innerHTML = "";
}
let imagesPdfUrl = null;

async function imagesToPDF() {
  const input = document.getElementById("imagesToPdfInput");
  const result = document.getElementById("imagesToPdfResult");

  if (!input.files || input.files.length === 0) {
    result.textContent = "Lütfen en az bir fotoğraf seç.";
    return;
  }
  if (typeof PDFLib === "undefined") {
  result.textContent = "PDF kütüphanesi yüklenemedi. İnternet bağlantını kontrol et.";
  return;
 }

  try {
    result.textContent = "PDF oluşturuluyor...";

    const pdf = await PDFLib.PDFDocument.create();

    for (const file of input.files) {
      const bytes = await file.arrayBuffer();
      let image;

      if (file.type === "image/jpeg") {
        image = await pdf.embedJpg(bytes);
      } else if (file.type === "image/png") {
        image = await pdf.embedPng(bytes);
      } else {
        throw new Error("Sadece JPG ve PNG dosyaları destekleniyor.");
      }

      const page = pdf.addPage([image.width, image.height]);

      page.drawImage(image, {
        x: 0,
        y: 0,
        width: image.width,
        height: image.height
      });
    }

    const pdfBytes = await pdf.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    if (imagesPdfUrl) URL.revokeObjectURL(imagesPdfUrl);
    imagesPdfUrl = URL.createObjectURL(blob);
    const url = imagesPdfUrl;

    const download = document.createElement("a");
    download.href = url;
    download.download = "pratik-fotograflar.pdf";
    download.textContent = "PDF'yi İndir";

    result.innerHTML = "";
    result.appendChild(document.createTextNode(
      input.files.length + " fotoğraf PDF'ye dönüştürüldü. "
    ));
    result.appendChild(download);

  } catch (error) {
    console.error(error);
    result.textContent = "Dönüştürme başarısız: " + error.message;
  }
}

function clearImagesToPDF() {
  if (imagesPdfUrl) {
  URL.revokeObjectURL(imagesPdfUrl);
  imagesPdfUrl = null;
 }
  document.getElementById("imagesToPdfInput").value = "";
  document.getElementById("imagesToPdfResult").innerHTML = "";
}

async function pdfToJPG() {
  const input = document.getElementById("pdfToJpgInput");
  const result = document.getElementById("pdfToJpgResult");

  if (!input.files || !input.files[0]) {
    result.textContent = "Lütfen bir PDF dosyası seç.";
    return;
  }
  if (typeof pdfjsLib === "undefined") {
  result.textContent = "PDF dönüştürme kütüphanesi yüklenemedi. İnternet bağlantını kontrol et.";
  return;
}

  try {
    result.textContent = "PDF sayfaları görsellere dönüştürülüyor...";

    const bytes = await input.files[0].arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(bytes)
    }).promise;
    if (pdf.numPages > 100) {
  result.textContent = "Bu araç tek seferde en fazla 100 sayfa dönüştürebilir.";
  return;
 }

    result.innerHTML = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });

      const canvas = document.createElement("canvas");
       if (!canvas) {
       result.textContent = "Görsel oluşturulamadı.";
       return;
       }
      const context = canvas.getContext("2d");
      if (!context) {
      result.textContent = "Görsel işleme başlatılamadı.";
      return;
      }

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({
        canvasContext: context,
        viewport: viewport
      }).promise;

      const imageUrl = canvas.toDataURL("image/jpeg", 0.9);

      const link = document.createElement("a");
      link.href = imageUrl;
      link.download = "pratik-sayfa-" + i + ".jpg";
      link.textContent = "Sayfa " + i + " JPG İndir";
      link.style.display = "block";
      link.style.marginTop = "10px";

      result.appendChild(link);
    }

    const message = document.createElement("p");
    message.textContent = pdf.numPages + " sayfa başarıyla dönüştürüldü.";
    result.prepend(message);

  } catch (error) {
    console.error(error);
    result.textContent = "Dönüştürme başarısız. PDF dosyasını kontrol et.";
  }
}

function clearPdfToJPG() {
  document.getElementById("pdfToJpgInput").value = "";
  document.getElementById("pdfToJpgResult").innerHTML = "";
}
const downloadObserver = new MutationObserver(() => {
  document.querySelectorAll(".result a").forEach(link => {
    if (link.href.startsWith("blob:") || link.href.startsWith("data:image/")) {
      link.classList.add("download-link");
    }
  });
});

downloadObserver.observe(document.body, {
  childList: true,
  subtree: true
});
