/**
 * DEĞER MOTORU - OTOMATİK KOORDİNAT HİZALAMA SİSTEMİ
 * SVG path'lerini kutuların gerçek pozisyonlarına göre dinamik olarak ayarlar.
 * Tüm SVG'ler 900px genişlik baz alınarak hesaplanır.
 */

document.addEventListener('DOMContentLoaded', function () {
    // Layout'un tam yerleşmesi için birkaç kademeli tetikleme
    setTimeout(updateValueEnginePaths, 100);
    setTimeout(updateValueEnginePaths, 800);
    setTimeout(updateValueEnginePaths, 2000);

    // Window resize'da da güncelle
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(updateValueEnginePaths, 300);
    });

    // IntersectionObserver ile bölüme gelindiğinde tekrar hesapla
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateValueEnginePaths();
            }
        });
    }, { threshold: 0.1 });

    const section = document.querySelector('.value-engine-section');
    if (section) observer.observe(section);
});

function updateValueEnginePaths() {
    const STANDARD_WIDTH = 900;

    // 1. ÜST MODÜLLER -> ARA BAĞLANTI (topConnectorSvg)
    const topBoxes = document.querySelectorAll('.engine-component');
    const topConnectorSvg = document.querySelector('.components-to-motor-connector svg');
    const engineCore = document.querySelector('.engine-core');

    if (topConnectorSvg && topBoxes.length) {
        let topPaths = topConnectorSvg.querySelectorAll('path');

        // Eksik path varsa oluştur
        if (topPaths.length === 0) {
            for (let i = 1; i <= 4; i++) {
                const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
                p.setAttribute("stroke", "#00d4ff");
                p.setAttribute("stroke-width", "3");
                p.setAttribute("fill", "none");
                p.setAttribute("opacity", "0.7");
                p.setAttribute("filter", "url(#connector-neon-glow)");
                p.classList.add("neon-flow-path", "input", `path-${i}`);
                topConnectorSvg.appendChild(p);
            }
            topPaths = topConnectorSvg.querySelectorAll('path');
        }

        const svgRect = topConnectorSvg.getBoundingClientRect();

        topBoxes.forEach((box, index) => {
            if (topPaths[index]) {
                const boxRect = box.getBoundingClientRect();
                const boxCenterX = (boxRect.left + boxRect.width / 2);
                const relativeX = boxCenterX - svgRect.left;
                const normalizedX = (relativeX / svgRect.width) * STANDARD_WIDTH;
                topPaths[index].setAttribute('d', `M ${normalizedX} 0 L ${normalizedX} 80`);
            }
        });
    }

    // 2. MERKEZ MOTOR SVG (centerSvg)
    const motorContainer = document.querySelector('.value-engine-diagram');
    const centerSvg = motorContainer ? motorContainer.querySelector('svg') : null;

    if (centerSvg && topBoxes.length && engineCore) {
        const inputPaths = centerSvg.querySelectorAll('path.input');
        const outputPaths = centerSvg.querySelectorAll('path.output');
        const svgRect = centerSvg.getBoundingClientRect();

        // Motorun (core) merkez koordinatı (900x350 SVG içinde)
        const centerX = 450;
        const centerY = 175;

        // GİRİŞ ÇİZGİLERİ: Üstten merkeze toplanma
        topBoxes.forEach((box, index) => {
            if (inputPaths[index]) {
                const boxRect = box.getBoundingClientRect();
                const boxCenterX = (boxRect.left + boxRect.width / 2);
                const relativeX = boxCenterX - svgRect.left;
                const normalizedX = (relativeX / svgRect.width) * STANDARD_WIDTH;

                // Üst dikey çizginin tam altından (normalizedX, 0) motor merkezine (centerX, centerY)
                inputPaths[index].setAttribute('d', `M ${normalizedX} 0 L ${normalizedX} 60 L ${centerX} ${centerY}`);
            }
        });

        // ÇIKIŞ ÇİZGİLERİ: Merkezden alttaki dikey yollara dağılma
        const bottomBoxes = document.querySelectorAll('.output-item');
        if (bottomBoxes.length) {
            bottomBoxes.forEach((box, index) => {
                if (outputPaths[index]) {
                    const boxRect = box.getBoundingClientRect();
                    const boxCenterX = (boxRect.left + boxRect.width / 2);
                    const relativeX = boxCenterX - svgRect.left;
                    const normalizedX = (relativeX / svgRect.width) * STANDARD_WIDTH;

                    // Motor merkezinden (centerX, centerY) alta (normalizedX, 350)
                    outputPaths[index].setAttribute('d', `M ${centerX} ${centerY} L ${normalizedX} 290 L ${normalizedX} 350`);
                }
            });
        }
    }

    // 3. ALT CASCADE SVG (cascadeSvg)
    const cascadeSvg = document.querySelector('.cascade-animation-container svg');
    if (cascadeSvg) {
        const bottomBoxes = document.querySelectorAll('.output-item');
        const cascadePaths = cascadeSvg.querySelectorAll('path');
        const svgRect = cascadeSvg.getBoundingClientRect();
        const centerX = 450;

        bottomBoxes.forEach((box, index) => {
            if (cascadePaths[index]) {
                const boxRect = box.getBoundingClientRect();
                const boxCenterX = (boxRect.left + boxRect.width / 2);
                const relativeX = boxCenterX - svgRect.left;
                const normalizedX = (relativeX / svgRect.width) * STANDARD_WIDTH;

                // Üstteki dikey çıkışın tam altından (normalizedX, 0) kutuya (normalizedX, 120)
                cascadePaths[index].setAttribute('d', `M ${normalizedX} 0 L ${normalizedX} 120`);
                // Not: Cascade şeklini korumak istersek: `M ${centerX} 0 L ${centerX} 20 L ${normalizedX} 20 L ${normalizedX} 120`
                // Ama kullanıcı "eşleşmiyor" dediği için dikey düz devam etmek daha güvenli
                cascadePaths[index].setAttribute('d', `M ${normalizedX} 0 L ${normalizedX} 120`);
            }
        });
    }

    console.log('✅ Value Engine paths synchronized perfectly across standard viewBoxes');
}
