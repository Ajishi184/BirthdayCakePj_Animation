(function () {
    var btn = document.getElementById('lightBtn');
    if (!btn) return;
    var lit = false;
    
    function openLetter() {
        document.body.classList.add('letter-open');
        var letter = document.querySelector('.letter');
        if (letter) letter.setAttribute('aria-hidden', 'false');
    }
    
    function closeLetter() {
        document.body.classList.remove('letter-open');
        var letter = document.querySelector('.letter');
        if (letter) letter.setAttribute('aria-hidden', 'true');
    }
    
    btn.addEventListener('click', function () {
        if (!lit) {
            lit = true;
            document.body.classList.add('lit');
            btn.textContent = 'Thắp nến';
            btn.setAttribute('aria-pressed', 'true');
            openLetter();
        } else {
            openLetter();
        }
    });
    
    var closeBtn = document.querySelector('.letter-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            closeLetter();
        });
    }
})();

window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
        document.body.classList.add('cake-in');
    }, 200); 
});
