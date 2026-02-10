var map=L.map('map').setView([12.0316,39.0476],13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
var info=`<h3>Églises de Lalibela</h3><b>Pays :</b> Éthiopie<br><br><b>Historique :</b> Ensemble religieux du XIIe–XIIIe siècle sous le roi Lalibela.<br><br><b>Technique :</b> Architecture monolithique taillée dans la roche volcanique.<br><br><b>Style :</b> Rupestre chrétien axoumite.<br><br><b>Valeur :</b> Patrimoine mondial de l’UNESCO.`;
var details=document.getElementById("details");
L.marker([12.0316,39.0476]).addTo(map).on('click',()=>{details.innerHTML=info;});
