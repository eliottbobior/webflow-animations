(function() {
  
  window.addEventListener('load', function() {
    
    // Créer la structure HTML
    var section = document.createElement('section');
    section.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:linear-gradient(135deg,#0f0c29,#302b63,#24243e);overflow:hidden;display:flex;align-items:center;justify-content:center;z-index:9999';
    
    var txtTop = document.createElement('div');
    txtTop.textContent = 'Opportunités off-market';
    txtTop.style.cssText = 'position:absolute;top:40%;left:50%;transform:translateX(-50%);font-size:80px;font-weight:900;color:white;text-transform:uppercase;letter-spacing:2px;opacity:0;white-space:nowrap';
    
    var txtBottom = document.createElement('div');
    txtBottom.textContent = 'Grand luxe';
    txtBottom.style.cssText = 'position:absolute;top:55%;left:50%;transform:translateX(-50%);font-size:80px;font-weight:900;color:white;text-transform:uppercase;letter-spacing:2px;opacity:0;white-space:nowrap';
    
    var centerBox = document.createElement('div');
    centerBox.style.cssText = 'position:absolute;width:0;height:80vh;max-height:600px;background:rgba(255,255,255,0.05);backdrop-filter:blur(10px);border:2px solid rgba(255,255,255,0.1);border-radius:20px;overflow:hidden;opacity:0';
    
    var img1 = document.createElement('img');
    img1.src = 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1200';
    img1.style.cssText = 'position:absolute;width:100%;height:100%;object-fit:cover;opacity:1;transition:opacity 1.5s';
    
    var img2 = document.createElement('img');
    img2.src = 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200';
    img2.style.cssText = 'position:absolute;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.5s';
    
    var img3 = document.createElement('img');
    img3.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200';
    img3.style.cssText = 'position:absolute;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.5s';
    
    centerBox.appendChild(img1);
    centerBox.appendChild(img2);
    centerBox.appendChild(img3);
    
    section.appendChild(txtTop);
    section.appendChild(txtBottom);
    section.appendChild(centerBox);
    
    document.body.appendChild(section);
    
    // Charger GSAP
    var gsapScript = document.createElement('script');
    gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
    document.head.appendChild(gsapScript);
    
    gsapScript.onload = function() {
      setTimeout(function() {
        
        var tl = gsap.timeline();
        
        tl.to(txtTop, {opacity: 1, y: 0, duration: 1, ease: 'power3.out'}, 0.5);
        tl.to(txtBottom, {opacity: 1, y: 0, duration: 1, ease: 'power3.out'}, 0.7);
        tl.to(txtTop, {x: '-35vw', duration: 1.2, ease: 'power2.inOut'}, '+=1');
        tl.to(txtBottom, {x: '35vw', duration: 1.2, ease: 'power2.inOut'}, '<');
        tl.to(centerBox, {width: '50vw', opacity: 1, duration: 1.5, ease: 'power3.inOut'}, '<0.3');
        
        setTimeout(function() {
          img1.style.opacity = '0';
          img2.style.opacity = '1';
        }, 4500);
        
        setTimeout(function() {
          img2.style.opacity = '0';
          img3.style.opacity = '1';
        }, 7500);
        
        setTimeout(function() {
          section.remove();
        }, 10000);
        
      }, 500);
    };
    
  });
  
})();
