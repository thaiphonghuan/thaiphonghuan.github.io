(function(){var lb=document.getElementById('lb'),im=lb.querySelector('img');
document.querySelectorAll('.th img').forEach(function(f){f.addEventListener('click',function(){im.src=f.src;im.alt=f.alt;lb.classList.add('on')})});
lb.addEventListener('click',function(){lb.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});})();
