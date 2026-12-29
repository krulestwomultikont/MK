// ==========================================================================
// BAZA DANYCH MONITORA KRULEWSKIEGO
// ==========================================================================
const monitorDb = {
  "2027": [
    { pos: 1, type: "Projekt uchwały Krulewskiej Rady Wyborczej", title: "Projekt uchwały nr 1/27 Krulewskiej Rady Wyborczej w sprawie określenia okręgów jednomandatowych w wyborach do Senatu Koronnego (uwagi można zgłaszać do 11.01.2027 r.)", date: "2027-01-04", url: "2027/MK2027poz1.pdf" }
  ],
  "2026": [
    { pos: 51, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 9/26 w sprawie wyrażenia opinii o projekcie dekretu o Krulewskiej Radzie Arystokratów", date: "2026-12-30", url: "2026/MK2026poz51.pdf" },
    { pos: 50, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 8/26 w sprawie wyrażenia opinii o projekcie dekretu o zmianie dekretu o prawie wyborczym i niektórych innych dekretów", date: "2026-12-30", url: "2026/MK2026poz50.pdf" },
    { pos: 49, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 7/26 w sprawie wyrażenia opinii o projekcie dekretu konstytucyjnego o zmianie Konstytucji Korony Krulestwa Multikont", date: "2026-12-29", url: "2026/MK2026poz49.pdf" },
    { pos: 48, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 6/26 w sprawie wyrażenia opinii o powołaniu Komendanta Głównego Koronnej Służby Ratowniczo-Gaśniczej", date: "2026-10-11", url: "2026/MK2026poz48.pdf" },
    { pos: 47, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 5/26 w sprawie wyrażenia opinii o powołaniu Komendanta Głównego Koronnego Korpusu Ochrony Porządku", date: "2026-10-11", url: "2026/MK2026poz47.pdf" },
    { pos: 46, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 39/26 w sprawie powołania Arcyinkwizytora do spraw wojskowych", date: "2026-10-11", url: "2026/MK2026poz46.pdf" },
    { pos: 45, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 38/26 w sprawie powołania Wysokiego Inkwizytora", date: "2026-10-11", url: "2026/MK2026poz45.pdf" },
    { pos: 44, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 37/26 w sprawie powołania wiceprezesa Wysokiego Trybunału Koronnego", date: "2026-10-11", url: "2026/MK2026poz44.pdf" },
    { pos: 43, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 36/26 w sprawie powołania wiceprezesów Koronnego Sądu Najwyższego", date: "2026-10-11", url: "2026/MK2026poz43.pdf" },
    { pos: 42, type: "Zarządzenie Ministra Spraw Wewnętrznych i Bezpieczeństwa Państwa", title: "Zarządzenie Ministra Spraw Wewnętrznych i Bezpieczeństwa Państwa nr 1/26 w sprawie powołania zastępców Komendanta Głównego Koronnej Służby Ratowniczo-Gaśniczej", date: "2026-10-11", url: "2026/MK2026poz42.pdf" },
    { pos: 41, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 35/26 w sprawie powołania Komendanta Głównego Koronnej Służby Ratowniczo-Gaśniczej", date: "2026-10-11", url: "2026/MK2026poz41.pdf" },
    { pos: 40, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 34/26 w sprawie powołania Komendanta Głównego Koronnego Korpusu Ochrony Porządku", date: "2026-10-11", url: "2026/MK2026poz40.pdf" },
    { pos: 39, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 33/26 w sprawie powołania szefów służb właściwych Wielkiej Armii Koronnej", date: "2026-10-11", url: "2026/MK2026poz39.pdf" },
    { pos: 38, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 32/26 w sprawie powołania zastępców Głównego Inspektora Gwardii Krula", date: "2026-10-11", url: "2026/MK2026poz38.pdf" },
    { pos: 37, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 31/26 w sprawie powołania Głównego Inspektora Gwardii Krula", date: "2026-10-11", url: "2026/MK2026poz37.pdf" },
    { pos: 36, type: "Zarządzenie Ministra Spraw Zagranicznych", title: "Zarządzenie Ministra Spraw Zagranicznych nr 1/26 w sprawie powołania Szefa Koronnego Korpusu Dyplomatycznego", date: "2026-10-11", url: "2026/MK2026poz36.pdf" },
    { pos: 35, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 30/26 w sprawie powołania Szefa Koronnej Administracji Skarbowej", date: "2026-10-11", url: "2026/MK2026poz35.pdf" },
    { pos: 34, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 29/26 w sprawie powołania Szefa Pałacu Krula", date: "2026-10-11", url: "2026/MK2026poz34.pdf" },
    { pos: 33, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 4/26 w sprawie wyboru członków Krulewskiej Rady Finansów", date: "2026-10-11", url: "2026/MK2026poz33.pdf" },
    { pos: 32, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 3/26 w sprawie wyboru Prezesa i członków Rady Obiektywizacji Informacji", date: "2026-10-11", url: "2026/MK2026poz32.pdf" },
    { pos: 31, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 2/26 w sprawie powołania Rzecznika Praw Obywatelskich", date: "2026-10-11", url: "2026/MK2026poz31.pdf" },
    { pos: 30, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 1/26 w sprawie powołania Prezesa Koronnej Izby Kontroli", date: "2026-10-11", url: "2026/MK2026poz30.pdf" },
    { pos: 29, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 28/26 w sprawie powołania Ministra Logistyki i Uzbrojenia Korony", date: "2026-04-15", url: "2026/MK2026poz29.pdf" },
    { pos: 28, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 27/26 w sprawie powołania Ministra Współpracy Wojskowej i Stabilizacji", date: "2026-04-15", url: "2026/MK2026poz28.pdf" },
    { pos: 27, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 26/26 w sprawie powołania Ministra Koronnych Wojsk Specjalnych", date: "2026-04-15", url: "2026/MK2026poz27.pdf" },
    { pos: 26, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 25/26 w sprawie powołania Ministra Sił Powietrznych i Obrony Przestrzeni", date: "2026-04-15", url: "2026/MK2026poz26.pdf" },
    { pos: 25, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 24/26 w sprawie powołania Ministra Krulewskiej Armady", date: "2026-04-15", url: "2026/MK2026poz25.pdf" },
    { pos: 24, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 23/26 w sprawie powołania Ministra Wojsk Lądowych", date: "2026-04-15", url: "2026/MK2026poz24.pdf" },
    { pos: 23, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 22/26 w sprawie powołania Kanclerza Wojskowego Korony", date: "2026-04-15", url: "2026/MK2026poz23.pdf" },
    { pos: 22, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 21/26 w sprawie odwołania Ministra Spraw Wojskowych", date: "2026-04-15", url: "2026/MK2026poz22.pdf" },
    { pos: 21, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 20/26 w sprawie powołania Prezesa Koronnego Sądu Najwyższego", date: "2026-04-15", url: "2026/MK2026poz21.pdf" },
    { pos: 20, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 19/26 w sprawie powołania Prezesa Izby Rozpoznawczej Koronnego Trybunału Administracyjnego", date: "2026-04-15", url: "2026/MK2026poz20.pdf" },
    { pos: 19, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 18/26 w sprawie powołania Pierwszego Prezesa Koronnego Trybunału Administracyjnego", date: "2026-04-15", url: "2026/MK2026poz19.pdf" },
    { pos: 18, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 17/26 w sprawie powołania Prezesa Wysokiego Trybunału Koronnego", date: "2026-04-15", url: "2026/MK2026poz18.pdf" },
    { pos: 17, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 16/26 w sprawie powołania sędziów Wysokiego Trybunału Koronnego", date: "2026-04-15", url: "2026/MK2026poz17.pdf" },
    { pos: 16, type: "Uchwała Senatu Koronnego", title: "Uchwała Senatu Koronnego nr 1/25 w sprawie wyboru sędziów Wysokiego Trybunału Koronnego", date: "2026-04-14", url: "2026/MK2026poz16.pdf" },
    { pos: 15, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 15/26 w sprawie powołania sędziów Koronnego Trybunału Administracyjnego", date: "2026-04-01", url: "2026/MK2026poz15.pdf" },
    { pos: 14, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 14/26 w sprawie powołania sędziów Koronnego Sądu Najwyższego", date: "2026-03-29", url: "2026/MK2026poz14.pdf" },
    { pos: 13, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 13/26 w sprawie powołania Ministra Rolnictwa", date: "2026-03-05", url: "2026/MK2026poz13.pdf" },
    { pos: 12, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 12/26 w sprawie powołania Ministra Zdrowia", date: "2026-03-05", url: "2026/MK2026poz12.pdf" },
    { pos: 11, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 11/26 w sprawie powołania Ministra Spraw Religijnych", date: "2026-03-05", url: "2026/MK2026poz11.pdf" },
    { pos: 10, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 10/26 w sprawie powołania Ministra Sprawiedliwości", date: "2026-03-05", url: "2026/MK2026poz10.pdf" },
    { pos: 9, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 9/26 w sprawie powołania Ministra Spraw Wojskowych", date: "2026-03-05", url: "2026/MK2026poz9.pdf" },
    { pos: 8, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 8/26 w sprawie powołania Ministra Pracy i Rodziny", date: "2026-03-05", url: "2026/MK2026poz8.pdf" },
    { pos: 7, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 7/26 w sprawie powołania Ministra Regionów", date: "2026-03-05", url: "2026/MK2026poz7.pdf" },
    { pos: 6, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 6/26 w sprawie powołania Ministra Edukacji i Nauki", date: "2026-03-05", url: "2026/MK2026poz6.pdf" },
    { pos: 5, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 5/26 w sprawie powołania Ministra Gospodarki", date: "2026-03-05", url: "2026/MK2026poz5.pdf" },
    { pos: 4, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 4/26 w sprawie powołania Ministra Spraw Zagranicznych", date: "2026-03-05", url: "2026/MK2026poz4.pdf" },
    { pos: 3, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 3/26 w sprawie powołania Ministra Finansów", date: "2026-03-05", url: "2026/MK2026poz3.pdf" },
    { pos: 2, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 2/26 w sprawie powołania Ministra Spraw Wewnętrznych i Bezpieczeństwa Państwa", date: "2026-03-05", url: "2026/MK2026poz2.pdf" },
    { pos: 1, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 1/26 w sprawie powołania Wiceprzewodniczącego Rządu Koronnego", date: "2026-02-24", url: "2026/MK2026poz1.pdf" }
  ],
  "2025": [
    { pos: 22, type: "Uchwała Izby Arystokratów Senatu Krulestwa Multikont", title: "Uchwała Izby Arystokratów Senatu Krulestwa Multikont nr 1/25 z 17.08.2025 r. w sprawie wyboru wicemarszałków Izby Arystokratów", date: "2025-08-17", url: "2025/MK2025poz22.pdf" },
    { pos: 21, type: "Uchwała Izby Multikont Senatu Krulestwa Multikont", title: "Uchwała Izby Multikont Senatu Krulestwa Multikont nr 2/25 z 17.08.2025 r. w sprawie wyboru wicemarszałków Izby Multikont", date: "2025-08-17", url: "2025/MK2025poz21.pdf" },
    { pos: 20, type: "Zarządzenie Marszałka Izby Multikont", title: "Zarządzenie Marszałka Izby Multikont nr 1/25 z 17.08.2025 r. w sprawie określenia liczby wicemarszałków Izby Multikont", date: "2025-08-17", url: "2025/MK2025poz20.pdf" },
    { pos: 19, type: "Uchwała Izby Multikont Senatu Krulestwa Multikont", title: "Uchwała Izby Multikont Senatu Krulestwa Multikont nr 1/25 z 17.08.2025 r. w sprawie wyboru Marszałka Izby Multikont", date: "2025-08-17", url: "2025/MK2025poz19.pdf" },
    { pos: 18, type: "Zarządzenie Krula Multikont", title: "Zarządzenie Krula Multikont nr 15/25 z 16.08.2025 r. w sprawie powołania Księcia Tronu na stanowisko Pierwszego Senatora", date: "2025-08-16", url: "2025/MK2025poz18.pdf" },
    { pos: 17, type: "Zarządzenie Wielkiego Diuka", title: "Zarządzenie Wielkiego Diuka nr 3/25 z 10.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Komendanta Głównego Straży Pożarnej", date: "2025-06-10", url: "2025/MK2025poz17.pdf" },
    { pos: 16, type: "Zarządzenie Wielkiego Diuka", title: "Zarządzenie Wielkiego Diuka nr 2/25 z 10.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Komendanta Straży Prawa", date: "2025-06-10", url: "2025/MK2025poz16.pdf" },
    { pos: 15, type: "Zarządzenie Wielkiego Diuka", title: "Zarządzenie Wielkiego Diuka nr 1/25 z 10.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Komendanta Głównego Korpusu Sił Porządku Państwa", date: "2025-06-10", url: "2025/MK2025poz15.pdf" },
    { pos: 14, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 14/25 z 10.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Rzecznika Praw Multikont i Botów", date: "2025-06-10", url: "2025/MK2025poz14.pdf" },
    { pos: 13, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 13/25 z 10.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Wielkiego Skarbnika", date: "2025-06-10", url: "2025/MK2025poz13.pdf" },
    { pos: 12, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 12/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Głównego Inspektora Cebulacji", date: "2025-06-09", url: "2025/MK2025poz12.pdf" },
    { pos: 11, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 11/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Głównego Inspektora Religii i Związków Wyznaniowych", date: "2025-06-09", url: "2025/MK2025poz11.pdf" },
    { pos: 10, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 10/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Szefa Krulewskiej Organizacji Wywiadu", date: "2025-06-09", url: "2025/MK2025poz10.pdf" },
    { pos: 9, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 9/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Szefa Biura Bezpieczeństwa Krulestwa", date: "2025-06-09", url: "2025/MK2025poz9.pdf" },
    { pos: 8, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 8/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Sekretarza Rady Lordów", date: "2025-06-09", url: "2025/MK2025poz8.pdf" },
    { pos: 7, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 7/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Lorda Ministra Zdrowia i Badań", date: "2025-06-09", url: "2025/MK2025poz7.pdf" },
    { pos: 6, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 6/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Lorda Ministra Edukacji i Rodziny", date: "2025-06-09", url: "2025/MK2025poz6.pdf" },
    { pos: 5, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 5/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Lorda Kwestora", date: "2025-06-09", url: "2025/MK2025poz5.pdf" },
    { pos: 4, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 4/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Lorda Kanclerza", date: "2025-06-09", url: "2025/MK2025poz4.pdf" },
    { pos: 3, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 3/25 z 09.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Lorda-Dowódcy Korpusu Dyplomatycznego", date: "2025-06-09", url: "2025/MK2025poz3.pdf" },
    { pos: 2, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 2/25 z 08.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Lorda Marszałka Krulestwa Multikont", date: "2025-06-08", url: "2025/MK2025poz2.pdf" },
    { pos: 1, type: "Zarządzenie Krula", title: "Zarządzenie Krula nr 1/25 z 08.06.2025 r. w sprawie potwierdzenia powołania na stanowisko Wielkiego Diuka Krulestwa Multikont", date: "2025-06-08", url: "2025/MK2025poz1.pdf" }
  ]
};

let currentTab = "2027";

// ==========================================================================
// RENDEROWANIE TABELI
// ==========================================================================
// ==========================================================================
// RENDEROWANIE TABELI Z OSOBNĄ KOLUMNĄ PDF
// ==========================================================================
function renderTableHtml(items, yearLabel) {
  return `
    <article class="item-card">
      <header class="item-header">
        <span class="item-sig">${yearLabel}</span>
        <span class="badge-grand">Liczba pozycji: ${items.length}</span>
      </header>
      <div class="item-body">
        <div class="table-responsive">
          <table class="official-table">
            <thead>
              <tr>
                <th style="width: 70px; text-align: center;">Pozycja</th>
                <th style="width: 260px;">Rodzaj aktu</th>
                <th>Tytuł aktu</th>
                <th style="width: 120px; text-align: center;">Data publikacji</th>
                <th style="width: 70px; text-align: center;">Plik</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => `
                <tr>
                  <td style="text-align: center;"><strong>${item.pos}</strong></td>
                  <td><span class="badge-meta">${item.type}</span></td>
                  <td>${item.title}</td>
                  <td style="text-align: center; color: #57606a;">${item.date}</td>
                  <td style="text-align: center;">
                    <a href="${item.url}" target="_blank" title="Pobierz dokument PDF: Poz. ${item.pos}" class="pdf-link">
                      <img src="pdf.png" alt="PDF" class="pdf-icon">
                    </a>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  `;
}

function loadTab(year, btnElement) {
  currentTab = year;
  document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  const container = document.getElementById("contentContainer");
  if (!container) return;

  const items = monitorDb[year] || [];
  container.innerHTML = renderTableHtml(items, `Dziennik Urzędowy Monitor Krulewski z ${year} r.`);
}

// ==========================================================================
// WYSZUKIWARKA CZASU RZECZYWISTEGO
// ==========================================================================
function hasMatch(val, query) {
  if (val === null || val === undefined) return false;
  return String(val).toLowerCase().includes(query);
}

function handleSearch() {
  const input = document.getElementById("registrySearch");
  if (!input) return;
  const query = input.value.trim().toLowerCase();
  const container = document.getElementById("contentContainer");
  if (!container) return;

  if (!query) {
    const activeBtn = Array.from(document.querySelectorAll('.tab-button')).find(b => b.textContent.includes(currentTab));
    loadTab(currentTab, activeBtn);
    return;
  }

  // Odznaczenie aktywnych zakładek podczas wyszukiwania ogólnego
  document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));

  let matches = [];
  Object.keys(monitorDb).forEach(year => {
    monitorDb[year].forEach(item => {
      if (
        hasMatch(item.pos, query) ||
        hasMatch(item.type, query) ||
        hasMatch(item.title, query) ||
        hasMatch(item.date, query)
      ) {
        matches.push({ ...item, year });
      }
    });
  });

  if (matches.length === 0) {
    container.innerHTML = `
      <div class="search-no-results">
        Nie odnaleziono aktów prawnych odpowiadających kryteriom: <strong>${query}</strong>.
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="search-results-info">Liczba dopasowanych pozycji w publikatorze: ${matches.length}</div>
    ${renderTableHtml(matches, "Wyniki wyszukiwania we wszystkich rocznikach")}
  `;
}

function clearSearch() {
  const input = document.getElementById("registrySearch");
  if (input) {
    input.value = "";
    const targetBtn = Array.from(document.querySelectorAll('.tab-button')).find(b => b.textContent.includes(currentTab));
    loadTab(currentTab, targetBtn);
  }
}

// ==========================================================================
// INICJALIZACJA
// ==========================================================================
window.addEventListener("DOMContentLoaded", () => {
  const defaultBtn = document.querySelector('.tab-button');
  loadTab('2027', defaultBtn);
});