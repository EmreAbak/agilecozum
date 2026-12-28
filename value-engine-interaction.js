/**
 * DEĞER MOTORU - HOVER INTERACTION SİSTEMİ
 * Modül hover'larında ilgili bağlantıyı parlatır.
 */

document.addEventListener('DOMContentLoaded', function () {
    // Tüm bileşenleri seç
    const components = document.querySelectorAll('.engine-component');
    const outputs = document.querySelectorAll('.output-item');
    const engineCore = document.querySelector('.engine-core');

    // Üst modüller için hover
    components.forEach((component, index) => {
        const connectionId = index + 1; // 1, 2, 3, 4

        component.addEventListener('mouseenter', function () {
            // İlgili path'i seç (SVG içindeki sıraya göre)
            const topPath = document.querySelector(`.components-to-motor-connector .path-${connectionId}`);
            // Diagram içindeki input path'ler (ilk 4 path)
            const corePath = document.querySelector(`.value-engine-diagram path.input.path-${connectionId}`);

            if (topPath) {
                topPath.style.stroke = '#00ffff';
                topPath.style.strokeWidth = '4';
                topPath.style.opacity = '1';
                topPath.style.filter = 'drop-shadow(0 0 15px #00ffff) url(#connector-neon-glow)';
            }

            if (corePath) {
                corePath.style.stroke = '#00ffff';
                corePath.style.strokeWidth = '3';
                corePath.style.opacity = '1';
                corePath.style.filter = 'drop-shadow(0 0 15px #00ffff) url(#neon-glow-vibrant)';
            }
        });

        component.addEventListener('mouseleave', function () {
            const topPath = document.querySelector(`.components-to-motor-connector .path-${connectionId}`);
            const corePath = document.querySelector(`.value-engine-diagram path.input.path-${connectionId}`);

            if (topPath) {
                topPath.style.stroke = '#00d4ff';
                topPath.style.strokeWidth = '3';
                topPath.style.opacity = '0.7';
                topPath.style.filter = 'url(#connector-neon-glow)';
            }

            if (corePath) {
                corePath.style.stroke = '#00d4ff';
                corePath.style.strokeWidth = '2';
                corePath.style.opacity = '1';
                corePath.style.filter = 'url(#neon-glow-vibrant)';
            }
        });
    });

    // Alt çıktılar için hover
    outputs.forEach((output, index) => {
        const connectionId = index + 1;

        output.addEventListener('mouseenter', function () {
            // İlgili output path'ini parlat
            const outputPath = document.querySelector(`.cascade-animation-container path.output.path-${connectionId}`);

            if (outputPath) {
                outputPath.style.stroke = '#00ffff';
                outputPath.style.strokeWidth = '4';
                outputPath.style.opacity = '1';
                outputPath.style.filter = 'drop-shadow(0 0 15px #00ffff) url(#neon-glow-vibrant)';
            }
        });

        output.addEventListener('mouseleave', function () {
            const outputPath = document.querySelector(`.cascade-animation-container path.output.path-${connectionId}`);

            if (outputPath) {
                outputPath.style.stroke = '#00d4ff';
                outputPath.style.strokeWidth = '2';
                outputPath.style.opacity = '1';
                outputPath.style.filter = 'url(#neon-glow-vibrant)';
            }
        });
    });

    // Merkez motor hover - Görsel kaymaları tetikleyen stil değişikliklerini temizle
    if (engineCore) {
        engineCore.addEventListener('mouseenter', function () {
            // Sadece path'leri parlat, motorun transform/box-shadow efekti CSS'te kalsın
            const allPaths = document.querySelectorAll('.neon-flow-path');
            allPaths.forEach(path => {
                path.style.stroke = '#00ffff';
                path.style.strokeWidth = '4';
                path.style.opacity = '1';
                path.style.filter = 'drop-shadow(0 0 20px #00ffff)';
            });
        });

        engineCore.addEventListener('mouseleave', function () {
            const allPaths = document.querySelectorAll('.neon-flow-path');
            allPaths.forEach(path => {
                const isInput = path.classList.contains('input');
                const isTop = path.parentElement.parentElement.classList.contains('components-to-motor-connector');

                path.style.stroke = '#00d4ff';
                path.style.strokeWidth = isTop ? '3' : '2';
                path.style.opacity = isTop ? '0.7' : '1';
                path.style.filter = '';
            });
        });

        // Tıklama ile "Boost" Etkisi
        engineCore.addEventListener('mousedown', function () {
            const allPaths = document.querySelectorAll('.neon-flow-path');
            allPaths.forEach(path => {
                path.classList.add('boost-mode');
            });

            // 1.5 saniye sonra normal hıza dön
            setTimeout(() => {
                allPaths.forEach(path => {
                    path.classList.remove('boost-mode');
                });
            }, 1000);
        });
    }
});
