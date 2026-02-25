  // Játék állapota
        let penz = 5000;
        const maxRaktar = 20;
        let raktar = [];
        
        // Statisztikák
        let statisztika = {
            bevetel: 0,
            kiadas: 0,
            sikeresEladas: 0,
            sikertelenEladas: 0,
            sikeresVetel: 0,
            sikertelenVetel: 0,
            eladasOsszeg: 0,
            vetelOsszeg: 0,
            partnerek: 0
        };
        
        // Kiválasztott termék
        let kivalasztottTermekEladas = null;
        
        // Aktuális oldal
        let aktivOldal = 'eladas';
        
        // Termékek listája
        const termekek = [
            { nev: 'Laptop', ikon: '💻', vetelar: 300, eladasiAr: 500 },
            { nev: 'Telefon', ikon: '📱', vetelar: 200, eladasiAr: 350 },
            { nev: 'Tablet', ikon: '📟', vetelar: 250, eladasiAr: 450 },
            { nev: 'Fejhallgató', ikon: '🎧', vetelar: 100, eladasiAr: 200 },
            { nev: 'Okosóra', ikon: '⌚', vetelar: 180, eladasiAr: 320 },
            { nev: 'Fényképező', ikon: '📷', vetelar: 400, eladasiAr: 700 },
            { nev: 'Játékkonzol', ikon: '🎮', vetelar: 600, eladasiAr: 1000 },
            { nev: 'Hangszóró', ikon: '🔊', vetelar: 220, eladasiAr: 380 }
        ];
        
        // Partnerek
        const partnerek = [
            { nev: 'Türelmes Béla',turelem: 100, alkukepesseg: 3 },
            { nev: 'Alkudozó Anna', turelem: 70, alkukepesseg: 2 },
            { nev: 'Nagykereskedő', turelem: 60, alkukepesseg: 2 },
            { nev: 'Viszonteladó', turelem: 80, alkukepesseg: 3 },
            { nev: 'Türelmetlen Tomi', turelem: 40, alkukepesseg: 1 },
            { nev: 'Nagylelkű Nóra', turelem: 90, alkukepesseg: 4 },
            { nev: 'Szigorú Sanyi', turelem: 30, alkukepesseg: 1 }
        ];
        

        let eladasAlku = {
            aktiv: false,
            partner: null,
            termek: null,
            kezdoAr: 0,
            jelenlegiAr: 0,
            alkukSzama: 0,
            maxAlkuk: 3
        };
        
        let vetelAlku = {
            aktiv: false,
            partner: null,
            termek: null,
            kezdoAr: 0,
            jelenlegiAr: 0,
            alkukSzama: 0,
            maxAlkuk: 3
        };


        document.getElementById('sideBtn').addEventListener('click', function() {
            document.getElementById('sidenav').classList.toggle('hidden');
        });
        
        document.getElementById('closeNav').addEventListener('click', function() {
            document.getElementById('sidenav').classList.add('hidden');
        });

     
        function valtOldal(oldal) {
            aktivOldal = oldal;
            
    
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('aktiv');
            });
            
   
            let cim = '';
            switch(oldal) {
                case 'eladas':
                    document.getElementById('menuEladas').classList.add('aktiv');
                    cim = 'Eladás';
                    break;
                case 'vetel':
                    document.getElementById('menuVetel').classList.add('aktiv');
                    cim = 'Vétel';
                    break;
                case 'inventory':
                    document.getElementById('menuInventory').classList.add('aktiv');
                    cim = 'Inventory';
                    frissitInventory();
                    break;
                case 'statisztika':
                    document.getElementById('menuStatisztika').classList.add('aktiv');
                    cim = 'Statisztika';
                    frissitStatisztika();
                    break;
            }
            document.getElementById('aktualisOldalCim').textContent = cim;
            

            document.querySelectorAll('.oldal').forEach(o => {
                o.classList.remove('aktiv');
            });
            document.getElementById(oldal + 'Oldal').classList.add('aktiv');
            
            frissitKijelzo();
        }

        function frissitKijelzo() {
            document.getElementById('penz').textContent = penz;
            document.getElementById('menuPenz').textContent = penz + ' Ft';
            document.getElementById('raktarSzam').textContent = raktar.length + '/' + maxRaktar;
            document.getElementById('menuRaktar').textContent = raktar.length + '/' + maxRaktar;
            

            if (eladasAlku.aktiv) {
                let turelem = Math.max(0, eladasAlku.partner.turelem - (eladasAlku.alkukSzama * 15));
                document.getElementById('eladasTurelemCsik').style.width = turelem + '%';
            }
            
            if (kivalasztottTermekEladas) {
                document.getElementById('kivalasztottTermekEladas').textContent = 
                    kivalasztottTermekEladas.ikon + ' ' + kivalasztottTermekEladas.nev;
            } else {
                document.getElementById('kivalasztottTermekEladas').textContent = 'Nincs kiválasztva';
            }
            

            if (vetelAlku.aktiv) {
                let turelem = Math.max(0, vetelAlku.partner.turelem - (vetelAlku.alkukSzama * 15));
                document.getElementById('vetelTurelemCsik').style.width = turelem + '%';
            }
        }


        function termekKivalasztasaEladas(termek) {
            kivalasztottTermekEladas = termek;
            document.getElementById('kivalasztottTermekEladas').textContent = 
                termek.ikon + ' ' + termek.nev;
            
            document.querySelectorAll('#eladasOldal .raktari-termek').forEach(e => {
                e.classList.remove('kivalasztva');
            });
            
            const elem = document.getElementById('raktar_' + termek.id);
            if (elem) elem.classList.add('kivalasztva');
            
            document.getElementById('eladasPartnerGomb').disabled = false;
        }


        function keresPartner(mod) {
            if (mod === 'eladas') {
                if (!kivalasztottTermekEladas) {
                    mutatUzenet('Válassz ki egy terméket a raktárból!', 'info');
                    return;
                }
                
                statisztika.partnerek++;
                
                let partner = partnerek[Math.floor(Math.random() * partnerek.length)];
                let termek = kivalasztottTermekEladas;
                let boltAr = termekek.find(t => t.nev === termek.nev).eladasiAr;
                let kezdoAr = Math.floor(boltAr * (0.4 + Math.random() * 0.4));
                
                eladasAlku = {
                    aktiv: true,
                    partner: partner,
                    termek: termek,
                    kezdoAr: kezdoAr,
                    jelenlegiAr: kezdoAr,
                    alkukSzama: 0,
                    maxAlkuk: partner.alkukepesseg
                };
                
  
                document.getElementById('eladasPartnerIkon').textContent = partner.ikon;
                document.getElementById('eladasPartnerTipus').textContent = partner.nev;
                frissitEladasAjanlat();
                
                document.getElementById('eladasAktivAlku').style.display = 'block';
                document.getElementById('eladasNincsAktiv').style.display = 'none';
                document.getElementById('eladasPartnerGomb').disabled = true;
                
            } else { 
                statisztika.partnerek++;
                
                let partner = partnerek[Math.floor(Math.random() * partnerek.length)];
                let randomTermek = termekek[Math.floor(Math.random() * termekek.length)];
                let kezdoAr = Math.floor(randomTermek.vetelar * (0.6 + Math.random() * 0.6));
                
                let tempTermek = {
                    id: 'temp_' + Date.now(),
                    nev: randomTermek.nev,
                    ikon: randomTermek.ikon,
                    vetelar: randomTermek.vetelar
                };
                
                vetelAlku = {
                    aktiv: true,
                    partner: partner,
                    termek: tempTermek,
                    kezdoAr: kezdoAr,
                    jelenlegiAr: kezdoAr,
                    alkukSzama: 0,
                    maxAlkuk: partner.alkukepesseg
                };
                

                document.getElementById('vetelPartnerIkon').textContent = partner.ikon;
                document.getElementById('vetelPartnerTipus').textContent = partner.nev;
                frissitVetelAjanlat();
                
                document.getElementById('vetelAktivAlku').style.display = 'block';
                document.getElementById('vetelNincsAktiv').style.display = 'none';
            }
            
            frissitKijelzo();
        }


        function frissitEladasAjanlat() {
            document.getElementById('eladasAjanlatSzoveg').innerHTML = `
                <div class="font-bold text-xl">${eladasAlku.termek.ikon} ${eladasAlku.termek.nev}</div>
                <div class="mt-2">Ajánlat: <span class="font-bold text-xl">${eladasAlku.jelenlegiAr}</span> Ft</div>
            `;
            
            document.getElementById('eladasAlkuGombok').innerHTML = `
                <button class="bg-white text-green-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition w-full" onclick="elfogadAlku('eladas')"> Elfogadom (${eladasAlku.jelenlegiAr} Ft)</button>
                <button class="bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 transition w-full" onclick="emelAjanlatot('eladas')"> Emelés +200 Ft</button>
                <button class="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition w-full" onclick="utasitas('eladas')"> Elutasítom</button>
            `;
        }

   
        function frissitVetelAjanlat() {
            document.getElementById('vetelAjanlatSzoveg').innerHTML = `
                <div class="font-bold text-xl">${vetelAlku.termek.ikon} ${vetelAlku.termek.nev}</div>
                <div class="mt-2">Kéri: <span class="font-bold text-xl">${vetelAlku.jelenlegiAr}</span> Ft</div>
            `;
            
            document.getElementById('vetelAlkuGombok').innerHTML = `
                <button class="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition w-full" onclick="elfogadAlku('vetel')">Megveszem (${vetelAlku.jelenlegiAr} Ft)</button>
                <button class="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-600 transition w-full" onclick="csokkentAjanlatot('vetel')">Alkudok -150 Ft</button>
                <button class="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition w-full" onclick="utasitas('vetel')"> Nem kérem</button>
            `;
        }


        function emelAjanlatot(mod) {
            if (mod === 'eladas') {
                if (!eladasAlku.aktiv) return;
                
                eladasAlku.alkukSzama++;
                eladasAlku.jelenlegiAr += 200;
                
                let turelem = eladasAlku.partner.turelem - (eladasAlku.alkukSzama * 15);
                
                if (turelem <= 0 || eladasAlku.alkukSzama > eladasAlku.maxAlkuk) {
                    mutatUzenet(`${eladasAlku.partner.nev} megunta az alkudozást és elment!`, 'sikertelen');
                    statisztika.sikertelenEladas++;
                    eladasAlku.aktiv = false;
                    document.getElementById('eladasAktivAlku').style.display = 'none';
                    document.getElementById('eladasNincsAktiv').style.display = 'block';
                    document.getElementById('eladasPartnerGomb').disabled = false;
                    frissitKijelzo();
                    return;
                }
                
                frissitEladasAjanlat();
                mutatUzenet(`Emeltél az áron. Új ajánlat: ${eladasAlku.jelenlegiAr} Ft`, 'sikeres');
                frissitKijelzo();
            }
        }


        function csokkentAjanlatot(mod) {
            if (mod === 'vetel') {
                if (!vetelAlku.aktiv) return;
                
                vetelAlku.alkukSzama++;
                vetelAlku.jelenlegiAr -= 150;
                
                let turelem = vetelAlku.partner.turelem - (vetelAlku.alkukSzama * 15);
                
                if (turelem <= 0 || vetelAlku.alkukSzama > vetelAlku.maxAlkuk || vetelAlku.jelenlegiAr < 50) {
                    mutatUzenet(`${vetelAlku.partner.nev} megunta az alkudozást és elment!`, 'sikertelen');
                    statisztika.sikertelenVetel++;
                    vetelAlku.aktiv = false;
                    document.getElementById('vetelAktivAlku').style.display = 'none';
                    document.getElementById('vetelNincsAktiv').style.display = 'block';
                    frissitKijelzo();
                    return;
                }
                
                frissitVetelAjanlat();
                mutatUzenet(`Alkudtál az árból. Új ajánlat: ${vetelAlku.jelenlegiAr} Ft`, 'sikeres');
                frissitKijelzo();
            }
        }

  
        function elfogadAlku(mod) {
            if (mod === 'eladas') {
                if (!eladasAlku.aktiv) return;
                
                penz += eladasAlku.jelenlegiAr;
                statisztika.bevetel += eladasAlku.jelenlegiAr;
                statisztika.sikeresEladas++;
                statisztika.eladasOsszeg += eladasAlku.jelenlegiAr;
                
                const index = raktar.findIndex(t => t.id === eladasAlku.termek.id);
                if (index !== -1) {
                    raktar.splice(index, 1);
                    torolTermekPolcrol(eladasAlku.termek.id);
                }
                
                mutatUzenet(`Eladtad ${eladasAlku.termek.nev}-t ${eladasAlku.jelenlegiAr} Ft-ért!`, 'sikeres');
                
                eladasAlku.aktiv = false;
                kivalasztottTermekEladas = null;
                document.getElementById('eladasAktivAlku').style.display = 'none';
                document.getElementById('eladasNincsAktiv').style.display = 'block';
                document.getElementById('eladasPartnerGomb').disabled = true;
                
            } else { 
                if (!vetelAlku.aktiv) return;
                
                if (penz < vetelAlku.jelenlegiAr) {
                    mutatUzenet('Nincs elég pénzed!', 'sikertelen');
                    return;
                }
                
                if (raktar.length >= maxRaktar) {
                    mutatUzenet('A raktár megtelt!', 'sikertelen');
                    return;
                }
                
                penz -= vetelAlku.jelenlegiAr;
                statisztika.kiadas += vetelAlku.jelenlegiAr;
                statisztika.sikeresVetel++;
                statisztika.vetelOsszeg += vetelAlku.jelenlegiAr;
                
                const ujTermek = {
                    id: Date.now() + Math.random(),
                    nev: vetelAlku.termek.nev,
                    ikon: vetelAlku.termek.ikon,
                    vetelar: vetelAlku.termek.vetelar
                };
                
                raktar.push(ujTermek);
                megjelenitRaktarban(ujTermek);
                
                mutatUzenet(`Megvetted ${vetelAlku.termek.nev}-t ${vetelAlku.jelenlegiAr} Ft-ért!`, 'sikeres');
                
                vetelAlku.aktiv = false;
                document.getElementById('vetelAktivAlku').style.display = 'none';
                document.getElementById('vetelNincsAktiv').style.display = 'block';
            }
            
            frissitKijelzo();
        }

 
        function utasitas(mod) {
            if (mod === 'eladas') {
                if (!eladasAlku.aktiv) return;
                mutatUzenet(`Nem fogadtad el az ajánlatot. ${eladasAlku.partner.nev} elment.`, 'info');
                statisztika.sikertelenEladas++;
                
                eladasAlku.aktiv = false;
                document.getElementById('eladasAktivAlku').style.display = 'none';
                document.getElementById('eladasNincsAktiv').style.display = 'block';
                document.getElementById('eladasPartnerGomb').disabled = false;
                
            } else {
                if (!vetelAlku.aktiv) return;
                mutatUzenet(`Nem fogadtad el az ajánlatot. ${vetelAlku.partner.nev} elment.`, 'info');
                statisztika.sikertelenVetel++;
                
                vetelAlku.aktiv = false;
                document.getElementById('vetelAktivAlku').style.display = 'none';
                document.getElementById('vetelNincsAktiv').style.display = 'block';
            }
            
            frissitKijelzo();
        }

   
        function mutatUzenet(szoveg, tipus) {
            const uzenetDiv = document.getElementById('uzenet');
            uzenetDiv.textContent = szoveg;
            uzenetDiv.className = 'uzenet ' + tipus;
            uzenetDiv.style.display = 'block';
            
            setTimeout(() => {
                uzenetDiv.style.display = 'none';
            }, 3000);
        }

     
        function vasarolTermeket(index) {
            const termek = termekek[index];
            
            if (penz < termek.vetelar) {
                mutatUzenet('Nincs elég pénzed!', 'sikertelen');
                return;
            }
            
            if (raktar.length >= maxRaktar) {
                mutatUzenet('A raktár megtelt!', 'sikertelen');
                return;
            }
            
            penz -= termek.vetelar;
            statisztika.kiadas += termek.vetelar;
            
            const ujTermek = {
                id: Date.now() + Math.random(),
                nev: termek.nev,
                ikon: termek.ikon,
                vetelar: termek.vetelar
            };
            
            raktar.push(ujTermek);
            megjelenitRaktarban(ujTermek);
            frissitKijelzo();
            
            mutatUzenet(`Megvettél 1 ${termek.nev}-t ${termek.vetelar} Ft-ért!`, 'sikeres');
        }

  
        function megjelenitRaktarban(termek) {

            for (let i = 0; i < 4; i++) {
                const eladasPolc = document.getElementById('eladasPolc' + i);
                if (eladasPolc && eladasPolc.children.length < 5) {
                    const termekDiv = document.createElement('div');
                    termekDiv.className = 'raktari-termek';
                    termekDiv.id = 'raktar_' + termek.id;
                    termekDiv.innerHTML = `${termek.ikon} ${termek.nev} <span class="text-xs">${termek.vetelar}Ft</span>`;
                    termekDiv.onclick = () => termekKivalasztasaEladas(termek);
                    eladasPolc.appendChild(termekDiv);
                    break;
                }
            }
            

            for (let i = 0; i < 4; i++) {
                const vetelPolc = document.getElementById('vetelPolc' + i);
                if (vetelPolc && vetelPolc.children.length < 5) {
                    const termekDiv = document.createElement('div');
                    termekDiv.className = 'raktari-termek opacity-75';
                    termekDiv.innerHTML = `${termek.ikon} ${termek.nev} <span class="text-xs">${termek.vetelar}Ft</span>`;
                    vetelPolc.appendChild(termekDiv);
                    break;
                }
            }

            for (let i = 0; i < 4; i++) {
                const inventoryPolc = document.getElementById('inventoryPolc' + i);
                if (inventoryPolc && inventoryPolc.children.length < 5) {
                    const termekDiv = document.createElement('div');
                    termekDiv.className = 'raktari-termek';
                    termekDiv.innerHTML = `${termek.ikon} ${termek.nev} <span class="text-xs">${termek.vetelar}Ft</span>`;
                    inventoryPolc.appendChild(termekDiv);
                    break;
                }
            }
        }


        function torolTermekPolcrol(id) {
            const elem = document.getElementById('raktar_' + id);
            if (elem) {
                elem.remove();
            }
            

            document.querySelectorAll('#vetelOldal .raktari-termek, #inventoryOldal .raktari-termek').forEach(e => {
                if (e.innerHTML.includes(id.toString().substring(0, 8))) {
                    e.remove();
                }
            });
        }


        function frissitInventory() {
            let osszErtek = 0;
            let legdragabb = { nev: '-', ar: 0 };
            
            raktar.forEach(t => {
                osszErtek += t.vetelar;
                if (t.vetelar > legdragabb.ar) {
                    legdragabb = { nev: t.nev, ar: t.vetelar };
                }
            });
            
            document.getElementById('inventoryOsszes').textContent = raktar.length;
            document.getElementById('inventoryErtek').textContent = osszErtek + ' Ft';
            document.getElementById('inventoryAtlag').textContent = 
                raktar.length > 0 ? Math.round(osszErtek / raktar.length) + ' Ft' : '0 Ft';
            document.getElementById('inventoryLegdragabb').textContent = 
                legdragabb.nev !== '-' ? legdragabb.nev + ' (' + legdragabb.ar + ' Ft)' : '-';
        }


        function frissitStatisztika() {
            document.getElementById('statBevetel').textContent = statisztika.bevetel + ' Ft';
            document.getElementById('statKiadás').textContent = statisztika.kiadas + ' Ft';
            document.getElementById('statProfit').textContent = (statisztika.bevetel - statisztika.kiadas) + ' Ft';
            document.getElementById('statPartnerek').textContent = statisztika.partnerek;
            
            document.getElementById('statSikeresEladas').textContent = statisztika.sikeresEladas;
            document.getElementById('statSikertelenEladas').textContent = statisztika.sikertelenEladas;
            document.getElementById('statAtlagEladas').textContent = 
                statisztika.sikeresEladas > 0 ? Math.round(statisztika.eladasOsszeg / statisztika.sikeresEladas) + ' Ft' : '0 Ft';
            
            document.getElementById('statSikeresVetel').textContent = statisztika.sikeresVetel;
            document.getElementById('statSikertelenVetel').textContent = statisztika.sikertelenVetel;
            document.getElementById('statAtlagVetel').textContent = 
                statisztika.sikeresVetel > 0 ? Math.round(statisztika.vetelOsszeg / statisztika.sikeresVetel) + ' Ft' : '0 Ft';
        }


        window.onload = function() {
            vasarolTermeket(0);
            vasarolTermeket(1);
            vasarolTermeket(2);
            vasarolTermeket(3);
            frissitKijelzo();
        };