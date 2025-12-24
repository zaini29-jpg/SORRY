const message = `TASHA... ZAI MINTA MAAF SEBAB TIBE ii .\nSayy tentang dia sbb buat streak dengan dia and tak bagi tau awal dengan TASHA, TASHA ... MAAFKAN ZAI YANG NDAK PEKA NI ); .\n\nZAI TAKNAK KEHILANGAN TASHA. ZAI TAKNAK TASHA TINGGALKAN ZAI. TASHA ZAI SAYANGKAN TASHA SO PLEASE MAAFKAN ZAII\n\nAWAKKK MAAFKAN SAYA SEBB BANYAK BUAT AWAK TERASA , PLEASEEEE JANGAN HILANG KEPERCAYAAN DEKAT ZAII\n\nTOLONG CAKAP DEKAT MNA ADA KESALAHAN ZAI BIAR ZAI FIXKANN (LOVE YOUUU TASHAA ).`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
