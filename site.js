(function(){var f=document.getElementById("zayavka");if(!f)return;
f.addEventListener("submit",function(e){e.preventDefault();var m=document.getElementById("msg");
var tel=f.tel.value.trim(),ok=f["f-ok"]?f["f-ok"].checked:document.getElementById("f-ok").checked;
if(!tel||!ok){m.style.display="block";m.style.background="#fde8e8";m.style.color="#7a1212";m.textContent=!tel?"Укажите телефон или Telegram.":"Нужно согласие на обработку данных.";return}
m.style.display="block";m.style.background="#e6f4ec";m.style.color="#14532d";
m.textContent="ДЕМО: заявка никуда не отправлена. Это прототип, в боевой версии она придёт в Telegram и на почту.";f.reset()})})();