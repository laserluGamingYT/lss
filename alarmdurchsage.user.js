// ==UserScript==
// @name         Wachalamierung
// @version      1.0.3
// @description  Speaks alarmed vehicles out
// @author       Me
// @match        https://www.leitstellenspiel.de/missions/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const useVehicleType = true;
    const playGong = true;
    const gongUrl = 'https://cdn.discordapp.com/attachments/1429212350883303608/1473724770406236232/feuerwehr-hamburg-alarm.mp3?ex=699740a5&is=6995ef25&hm=726cb8c570235b8547001a14fae4c727d4e518632c25ee3f7ab40e5d1f282edc&';
    const renamedVariables = [
        ["KTW", "KTW"], ["FuStW", "Funkstreife"], ["GruKw", "Gruppenkraftwagen"], ["leBefKw", "Leichter Befehlskraftwagen"]
    ];

    const alarmBtns = document.getElementById('mission_alarm_btn').parentElement.children;
    Array.from(alarmBtns).forEach(btn => btn.addEventListener('click', () => {
        const vehicles = Array.from(document.querySelectorAll('#vehicle_show_table_body_all .vehicle_select_table_tr')).filter(r => r.querySelector('.vehicle_checkbox:checked'));
        const buildings = {};
        vehicles.forEach(vehicle => {
            const building = vehicle.querySelector('a[href^="/buildings/"]');
            if (!building) return;
            const buildingCaption = building.textContent.trim();
            const buildingId = building.href.match  (/\d+$/)[0];
            if (!buildings.hasOwnProperty(buildingId)) buildings[buildingId] = {caption: buildingCaption, vehicles: []};
            //buildings[buildingId].vehicles.push(vehicle.querySelector('.mission_vehicle_label').textContent.trim());
            buildings[buildingId].vehicles.push(useVehicleType ? vehicle.getAttribute('vehicle_type') : vehicle.querySelector('.mission_vehicle_label').textContent.trim());
        });
        let speech = 'Alarm für: ' + Object.values(buildings).map(b => `${b.caption}: ${b.vehicles}!`).join(' ') + 'Einsatz: ' + document.getElementById('missionH1').textContent.trim();
        for(var i = 0; i < renamedVariables.length; i++)
    {
         speech = speech.replaceAll(renamedVariables[i][0], renamedVariables[i][1]);
    }
        tellParent(`const alarmt2s = new SpeechSynthesisUtterance();alarmt2s.text = ${JSON.stringify(speech)};alarmt2s.lang = speechSynthesis.getVoices().find(voice => voice.lang === 'de');alarmt2s.rate = 1;${playGong ? `const gong = new Audio('${gongUrl}');gong.addEventListener('ended', () => ` : ''}speechSynthesis.speak(alarmt2s)${playGong ? `);gong.play();` : ''}`);
    }));
})();
