/* UI localization. Official stop names stay in their local form in English/German.
   Serbian Cyrillic uses transliteration, and canonical names remain unchanged for routing. */
const BLi18n=(()=>{
 const rows=`
BL Go – Planer puta i red vožnje za Banju Luku|BL Go – Journey planner and timetables for Banja Luka|BL Go – Routenplaner und Fahrpläne für Banja Luka
BL Go – digitalni red vožnje, linije, stajališta i planer putovanja za Banju Luku.|BL Go – digital timetables, bus routes, stops and journey planning for Banja Luka.|BL Go – digitale Fahrpläne, Buslinien, Haltestellen und Routenplanung für Banja Luka.
BL Go je nezavisni digitalni projekat namijenjen građanima, studentima, zaposlenima i posjetiocima Banje Luke. Naša misija je pristupačniji javni prevoz: manje čekanja, lakše snalaženje i više informacija na jednom mjestu. Razvijamo platformu koja povezuje mapu mreže, digitalne rasporede i planiranje svakodnevnih putovanja. BL Go nije zvanični servis Grada niti prevoznik.|BL Go is an independent digital project for residents, students, employees and visitors to Banja Luka. Our mission is more accessible public transport: less waiting, easier navigation and more information in one place. We are building a platform that connects network maps, digital timetables and everyday journey planning. BL Go is not an official city service or a transport operator.|BL Go ist ein unabhängiges digitales Projekt für Einwohner, Studierende, Berufstätige und Besucher von Banja Luka. Unsere Mission ist ein zugänglicherer Nahverkehr: weniger Wartezeit, bessere Orientierung und mehr Informationen an einem Ort. Wir entwickeln eine Plattform für Netzpläne, digitale Fahrpläne und die tägliche Routenplanung. BL Go ist kein offizieller städtischer Dienst oder Verkehrsunternehmen.
BL Go možeš koristiti u pregledniku na telefonu ili računaru bez instalacije i registracije. Za očitavanje kartice potreban je uređaj s podrškom za Web NFC.|Use BL Go in your phone or computer browser without installation or registration. Reading cards requires a device that supports Web NFC.|BL Go lässt sich ohne Installation oder Registrierung im Browser auf dem Handy oder Computer nutzen. Zum Lesen von Karten ist ein Gerät mit Web-NFC-Unterstützung erforderlich.
BL Go podrška|BL Go support|BL Go Support
BL Go trenutno nema potvrđene podatke o kašnjenjima i obustavama u realnom vremenu.|BL Go currently has no verified real-time delay or disruption data.|BL Go verfügt derzeit über keine bestätigten Echtzeitdaten zu Verspätungen oder Störungen.
Banja Luka trenutno nema tramvajski saobraćaj. BL Go trenutno prikazuje autobuske linije.|Banja Luka currently has no tram service. BL Go currently displays bus routes.|Banja Luka hat derzeit keinen Straßenbahnverkehr. BL Go zeigt derzeit Buslinien.
Banju Luku.|Banja Luka.|Banja Luka.
Bez presjedanja|No transfers|Ohne Umstieg
Da li mapa prikazuje autobuse uživo?|Does the map show live buses?|Zeigt die Karte Busse live an?
Datum|Date|Datum
Dostupnost podataka BL Go mreže.|Availability of BL Go network data.|Verfügbarkeit der BL Go Netzdaten.
GPS integracija u pripremi|GPS integration pending|GPS-Anbindung in Vorbereitung
Gdje želiš stići?|Where are you going?|Wohin möchtest du fahren?
Grad je bliži|The city is closer|Die Stadt rückt näher
Gradske|Urban|Stadtlinien
Imaš prijedlog, primijetio si grešku ili želiš unaprijediti BL Go? Pripremi poruku i podijeli je. Kontakt BL Go još nije objavljen.|Have a suggestion, spotted an error or want to improve BL Go? Prepare and share a message. BL Go contact details have not yet been published.|Hast du einen Vorschlag, einen Fehler entdeckt oder möchtest du BL Go verbessern? Erstelle und teile eine Nachricht. Die BL Go Kontaktdaten sind noch nicht veröffentlicht.
Interaktivna mapa linija u Banjoj Luci|Interactive map of Banja Luka bus routes|Interaktive Karte der Buslinien in Banja Luka
Isplaniraj svoje putovanje|Plan your journey|Plane deine Fahrt
Izaberi redovni, redukovani ili praznični režim i pogledaj planirani polazak na mapi.|Select regular, reduced or holiday service and view scheduled departures on the map.|Wähle den regulären, reduzierten oder Feiertagsfahrplan und sieh die geplanten Abfahrten auf der Karte.
Izaberi tačke na mapi, stajališta ili svoju trenutnu lokaciju.|Choose points on the map, stops or your current location.|Wähle Punkte auf der Karte, Haltestellen oder deinen aktuellen Standort.
Izvor rasporeda: javno objavljeni redovi vožnje Grada Banja Luka. Digitalizovani rasporedi mogu odstupati od naknadnih izmjena. Podaci o karti i trasama ©|Timetable source: publicly available City of Banja Luka timetables. Digitized schedules may not reflect later changes. Map and route data ©|Fahrplanquelle: öffentlich bereitgestellte Fahrpläne der Stadt Banja Luka. Digitalisierte Fahrpläne können von späteren Änderungen abweichen. Karten- und Routendaten ©
(ODbL), GeoNames i OSRM.|(ODbL), GeoNames and OSRM.|(ODbL), GeoNames und OSRM.
Kako da provjerim polazak?|How do I check a departure?|Wie prüfe ich eine Abfahrt?
Kako funkcionišu procjene dolaska?|How are arrival times estimated?|Wie werden Ankunftszeiten geschätzt?
Kako izabrati lokaciju na mapi?|How do I select a location on the map?|Wie wähle ich einen Ort auf der Karte?
Kako mogu očitati NFC karticu?|How do I read an NFC card?|Wie lese ich eine NFC-Karte?
Kako pregledati izabrani polazak?|How do I view a selected departure?|Wie sehe ich eine ausgewählte Abfahrt?
Karte i NFC|Tickets and NFC|Tickets und NFC
Karte|Tickets|Tickets
Klikni na mapu za izbor polazišta.|Click the map to select your starting point.|Klicke auf die Karte, um deinen Startpunkt zu wählen.
Kontakt i podrška|Contact and support|Kontakt und Hilfe
Kontakt|Contact|Kontakt
Koristi moju lokaciju|Use my location|Meinen Standort verwenden
Kuda putuješ?|Where are you going?|Wohin geht die Fahrt?
Lakše kroz|Getting around|Einfach unterwegs in
Linije i polasci|Routes and departures|Linien und Abfahrten
Mapa mreže|Network map|Netzplan
Meni|Menu|Menü
Mogu li kupiti kartu putem BL Go?|Can I buy tickets through BL Go?|Kann ich Tickets über BL Go kaufen?
Moram li instalirati aplikaciju?|Do I need to install an app?|Muss ich eine App installieren?
NFC kartica|NFC card|NFC-Karte
Na mapi su prikazane orijentacione trase i stajališta. Vlastiti BL Go GPS uređaji još nisu povezani sa autobusima. GPS pozicije i kašnjenja zato nisu dostupni. Ne prikazujemo simulirane autobuse kao stvarna vozila.|The map shows approximate routes and stops. BL Go's own GPS devices are not yet connected to buses. Live locations and delays are therefore unavailable. Simulated buses are never presented as real vehicles.|Die Karte zeigt ungefähre Linienverläufe und Haltestellen. Die eigenen BL Go GPS-Geräte sind noch nicht mit Bussen verbunden. Live-Positionen und Verspätungen sind daher nicht verfügbar. Simulierte Busse werden nie als reale Fahrzeuge dargestellt.
Na podržanom telefonu prisloni kompatibilnu NFC karticu i provjeri može li uređaj očitati njen NDEF zapis.|Hold a compatible NFC card against a supported phone to check whether it can read its NDEF record.|Halte eine kompatible NFC-Karte an ein unterstütztes Handy, um zu prüfen, ob der NDEF-Datensatz gelesen werden kann.
Na vrh stranice|Back to top|Zum Seitenanfang
Napiši prijedlog|Write a suggestion|Vorschlag schreiben
O nama|About us|Über uns
Obavještenja|Service notices|Meldungen
Odaberi tačke klikom na mapu ili pretraži stajališta.|Select points on the map or search for stops.|Wähle Punkte auf der Karte oder suche nach Haltestellen.
Odakle krećeš?|Where are you starting?|Wo startest du?
Odredište na mapi|Destination on map|Ziel auf der Karte
Odredište|Destination|Ziel
Omiljene|Favorites|Favoriten
Online kupovina, validacija i saldo još nisu povezani sa sistemom izdavaoca. BL Go ne naplaćuje karte. Za cijene i pretplatne karte kontaktiraj prevoznika.|Online purchasing, validation and balance are not connected to the ticket issuer yet. BL Go does not charge for tickets. Contact the operator for fares and passes.|Online-Kauf, Entwertung und Guthaben sind noch nicht mit dem Ticketsystem verbunden. BL Go erhebt keine Ticketgebühren. Für Preise und Zeitkarten wende dich an das Verkehrsunternehmen.
Očitaj karticu|Read card|Karte lesen
Planer puta|Journey planner|Routenplaner
Planiraj putovanje|Plan a journey|Fahrt planen
Planiraj put|Plan a journey|Fahrt planen
Planirani red vožnje|Scheduled timetable|Planmäßiger Fahrplan
Pogledaj digitalne polaske po smjeru i danu, stajališta i trasu. Sačuvaj omiljenu liniju za naredno putovanje.|View digital departures by direction and day, stops and route. Save your favorite line for your next journey.|Sieh digitale Abfahrten nach Richtung und Tag, Haltestellen und Linienverlauf. Speichere deine Lieblingslinie für die nächste Fahrt.
Polazište na mapi|Starting point on map|Startpunkt auf der Karte
Polazište|Starting point|Startpunkt
Pomoć i česta pitanja|Help and FAQs|Hilfe und FAQ
Postoji li tramvaj u Banjoj Luci?|Is there a tram in Banja Luka?|Gibt es eine Straßenbahn in Banja Luka?
Početna|Home|Startseite
Praznični raspored|Holiday schedule|Feiertagsfahrplan
Pretraži linije i stajališta|Search routes and stops|Linien und Haltestellen suchen
Prigradske|Suburban|Umlandlinien
Prijavi netačan polazak, lokaciju stajališta ili predloži poboljšanje. Pripremi poruku za dijeljenje; zvanični kontakt BL Go biće objavljen nakon uspostavljanja kanala podrške.|Report an incorrect departure or stop location, or suggest an improvement. Prepare a message to share; official BL Go contact details will be published once support channels are established.|Melde eine falsche Abfahrt oder Haltestellenposition oder schlage eine Verbesserung vor. Bereite eine Nachricht zum Teilen vor; die offiziellen BL Go Kontaktdaten werden nach Einrichtung der Supportkanäle veröffentlicht.
Prijavi problem|Report a problem|Problem melden
Prikaži sve linije|Show all routes|Alle Linien anzeigen
Pronađi liniju|Find a route|Linie finden
Pronađi liniju, odaberi smjer i dan, a zatim dodirni željeno vrijeme. BL Go prikazuje trasu, redoslijed stajališta i procijenjeni prolazak autobusa, sa izborom ulaznog i izlaznog stajališta.|Find a route, select the direction and day, then tap a departure time. BL Go shows the route, the order of stops and estimated bus times, with boarding and alighting stop selection.|Finde eine Linie, wähle Richtung und Tag und tippe dann auf die Abfahrtszeit. BL Go zeigt den Linienverlauf, die Reihenfolge der Haltestellen und geschätzte Fahrzeiten mit Ein- und Ausstiegshaltestellen.
Pronađi rutu|Find a journey|Verbindung suchen
Pronađi svoju liniju, planiraj putovanje i istraži Banju Luku — sve na jednom mjestu.|Find your bus, plan your journey and explore Banja Luka — all in one place.|Finde deine Buslinie, plane deine Fahrt und entdecke Banja Luka – alles an einem Ort.
Provjeri liniju|Check a route|Linie prüfen
Putovanje uz BL Go|Travel with BL Go|Unterwegs mit BL Go
Red vožnje|Timetable|Fahrplan
Redukovani raspored|Reduced schedule|Reduzierter Fahrplan
Republika Srpska · BiH|Republika Srpska · Bosnia and Herzegovina|Republika Srpska · Bosnien und Herzegowina
Saobraćaj|Traffic|Verkehr
Stanje u saobraćaju|Service status|Verkehrslage
Sve linije|All routes|Alle Linien
Tvoj vodič kroz javni prevoz|Your public transport guide|Dein Begleiter im Nahverkehr
U planeru pritisni Polazište na mapi, a zatim klikni željenu tačku. Ponovi za odredište. Možeš koristiti i GPS telefona uz svoju dozvolu ili pretražiti poznata stajališta.|In the planner, select Starting point on map and click your chosen point. Repeat for your destination. You can also use your phone location with permission or search known stops.|Wähle im Routenplaner Startpunkt auf der Karte und klicke auf den gewünschten Punkt. Wiederhole dies für das Ziel. Du kannst auch mit deiner Einwilligung den Handy-Standort verwenden oder bekannte Haltestellen suchen.
U redu vožnje pronađi svoju liniju. Izaberi smjer, dan i redovni ili redukovani raspored. Prikaz je digitalizovan iz gradskih rasporeda i potrebno je provjeriti posebne polaske i naknadne izmjene.|Find your route in the timetable. Choose the direction, day and regular or reduced schedule. The data is digitized from city timetables; special departures and later changes need verification.|Finde deine Linie im Fahrplan. Wähle Richtung, Tag und regulären oder reduzierten Fahrplan. Die Daten wurden aus städtischen Fahrplänen digitalisiert; Sonderfahrten und spätere Änderungen müssen überprüft werden.
Uključi NFC na Android telefonu, otvori BL Go u Chromeu i odaberi „Očitaj karticu“. Dozvoli pristup i prisloni karticu uz poleđinu telefona. Web NFC podržava NDEF zapise. Provjera salda, naplata i validacija prevoznih karata zahtijevaju povezivanje sa sistemom izdavaoca.|Enable NFC on your Android phone, open BL Go in Chrome and choose Read card. Allow access and hold the card against the back of your phone. Web NFC supports NDEF records. Checking balances, payment and ticket validation require integration with the issuer.|Aktiviere NFC auf deinem Android-Handy, öffne BL Go in Chrome und wähle Karte lesen. Erlaube den Zugriff und halte die Karte an die Rückseite des Handys. Web NFC unterstützt NDEF-Datensätze. Guthabenprüfung, Zahlung und Ticketentwertung erfordern eine Anbindung an das Ticketsystem.
Umanji mapu|Zoom out|Karte verkleinern
Upiši polazište i odredište, izaberi datum i uporedi direktne veze i moguće presjedanje.|Enter a starting point and destination, choose a date and compare direct routes and transfers.|Gib Start und Ziel ein, wähle ein Datum und vergleiche Direktverbindungen und Umstiege.
Usluge|Services|Services
Uvećaj mapu|Zoom in|Karte vergrößern
Vlastito praćenje vozila još nije povezano. Stvarne pozicije biće dostupne nakon ugradnje GPS uređaja. Demonstracija je odvojena od stvarnog praćenja.|Our own vehicle tracking is not connected yet. Real vehicle locations will be available once GPS devices are installed. The demonstration is separate from actual tracking.|Die eigene Fahrzeugortung ist noch nicht angebunden. Reale Positionen werden nach Installation der GPS-Geräte verfügbar sein. Die Demonstration ist von der echten Ortung getrennt.
Vrati početni prikaz|Reset map view|Kartenansicht zurücksetzen
Vrijeme kretanja|Departure time|Abfahrtszeit
Vrijeme na stajalištu procjenjuje se prema dužini dostupne trase i planiranom terminalnom polasku. Pješačenje se procjenjuje prema vazdušnoj udaljenosti uz dodatak za put; isprekidana linija nije potvrđena pješačka staza. Nisu potvrđeni stvarni dolasci niti povratne trase.|Stop times are estimated from the available route length and scheduled terminal departure. Walking times use straight-line distance with an allowance; the dashed line is not a confirmed walking path. Actual arrivals and return routes have not been verified.|Haltestellenzeiten werden aus der verfügbaren Streckenlänge und der geplanten Abfahrt an der Endhaltestelle geschätzt. Fußwege werden aus der Luftlinie mit Zuschlag berechnet; die gestrichelte Linie ist kein bestätigter Fußweg. Tatsächliche Ankünfte und Rückfahrstrecken sind nicht bestätigt.
Zamijeni polazište i odredište|Swap start and destination|Start und Ziel tauschen
Zatvori|Close|Schließen
gradskih i prigradskih linija|urban and suburban bus routes|Stadt- und Umlandbuslinien
uz BL Go.|with BL Go.|mit BL Go.
© 2026 BL Go · Nezavisni projekat|© 2026 BL Go · Independent project|© 2026 BL Go · Unabhängiges Projekt
Česta pitanja|Frequently asked questions|Häufig gestellte Fragen
+ rezerva za presjedanje|+ transfer buffer|+ Umstiegspuffer
poseban ili nesiguran|special or uncertain|Sonderfahrt oder unsicher
Pokušaj drugo vrijeme, obližnje stajalište ili uključi presjedanje.|Try another time, a nearby stop or enable transfers.|Versuche eine andere Zeit, eine nahe Haltestelle oder aktiviere Umstiege.
Autobuska trasa|Bus route|Busstrecke
BL Go još ne prodaje niti validira karte.|BL Go does not yet sell or validate tickets.|BL Go verkauft oder entwertet noch keine Tickets.
Blizu odredišta|Near the destination|In der Nähe des Ziels
Blizu polazišta|Near the starting point|In der Nähe des Startpunkts
Dan|Day|Tag
Detalji i mapa|Details and map|Details und Karte
Detalji polaska|Departure details|Abfahrtsdetails
Do stajališta|Walk to stop|Zur Haltestelle
Dodirni srce uz liniju u redu vožnje da je sačuvaš ovdje.|Tap the heart next to a route in the timetable to save it here.|Tippe auf das Herz neben einer Linie im Fahrplan, um sie hier zu speichern.
Dodirni vrijeme polaska da otvoriš mapu, izabereš ulazno i izlazno stajalište i izračunaš vrijeme dolaska. * označava posebnu ili nesigurno očitanu vožnju; nije potvrđeno da prolazi svim stajalištima.|Tap a departure time to open the map, select boarding and alighting stops and calculate arrival time. * marks a special or uncertain departure; it has not been confirmed to serve every stop.|Tippe auf eine Abfahrtszeit, um die Karte zu öffnen, Ein- und Ausstiegshaltestellen zu wählen und die Ankunftszeit zu berechnen. * markiert eine Sonderfahrt oder unsichere Angabe; nicht alle Haltestellen sind bestätigt.
Dodirni vrijeme za mapu|Tap a time for the map|Zeit antippen für die Karte
Dolazak na odredište|Arrival at destination|Ankunft am Ziel
Dostupna geometrija i stajališta. Smjer povratka i posebne varijante mogu odstupati.|Available route geometry and stops. The return direction and special variants may differ.|Verfügbare Streckengeometrie und Haltestellen. Rückrichtung und Sondervarianten können abweichen.
Dostupna je djelimična geometrija linije.|Only part of the route geometry is available.|Die Streckengeometrie ist nur teilweise verfügbar.
GPS podaci dostupni|GPS data available|GPS-Daten verfügbar
Gradska linija|Urban route|Stadtlinie
Hod do stajališta|Walk to stop|Fußweg zur Haltestelle
Izaberi ovu tačku|Select this point|Diesen Punkt wählen
Izaberi tačno stajalište sa liste ili označi tačku na mapi.|Choose the specific stop from the list or mark a point on the map.|Wähle die genaue Haltestelle aus der Liste oder markiere einen Punkt auf der Karte.
Izabrani dio vožnje|Selected route segment|Gewählter Streckenabschnitt
Izlazak na|Alight at|Ausstieg an
Izlazno stajalište|Alighting stop|Ausstiegshaltestelle
Izlaz:|Alight:|Ausstieg:
Izlaz|Alight|Ausstieg
Karte i plaćanje|Tickets and payment|Tickets und Zahlung
Kartica je očitana. Broj NDEF zapisa:|Card read. NDEF records:|Karte gelesen. NDEF-Datensätze:
Klikni mjesto odakle krećeš. Izabira se najbliže raspoloživo ulazno stajalište.|Click your starting point. The nearest available boarding stop is selected.|Klicke auf deinen Startpunkt. Die nächstgelegene verfügbare Einstiegshaltestelle wird gewählt.
Klikni na mjesto odakle krećeš.|Click your starting point.|Klicke auf deinen Startpunkt.
Klikni na svoje odredište.|Click your destination.|Klicke auf dein Ziel.
Klikni stajalište ili konačno odredište. Izabira se najbliže naredno stajalište.|Click a stop or your final destination. The nearest subsequent stop is selected.|Klicke auf eine Haltestelle oder dein endgültiges Ziel. Die nächste geeignete Haltestelle wird gewählt.
Klikni stajalište ili mjesto gdje želiš izaći.|Click a stop or the place where you want to alight.|Klicke auf eine Haltestelle oder den Ort, an dem du aussteigen möchtest.
Kontakt BL Go još nije objavljen. Poruku možeš kopirati ili podijeliti. Ovim ne šalješ poruku BL Go timu.|BL Go contact details have not yet been published. You can copy or share your message. This does not send a message to the BL Go team.|Die BL Go Kontaktdaten sind noch nicht veröffentlicht. Du kannst deine Nachricht kopieren oder teilen. Sie wird dadurch nicht an das BL Go Team gesendet.
Kopiraj označeni tekst.|Copy the selected text.|Kopiere den markierten Text.
Kopiraj poruku|Copy message|Nachricht kopieren
Kreni najkasnije oko|Leave no later than about|Spätestens losgehen um ca.
Kreni s moje lokacije|Start from my location|Von meinem Standort starten
Kretanje sa odabrane tačke|Leave the selected point|Start am gewählten Punkt
Lokacija trenutno nije dostupna. Pokušaj ponovo ili izaberi tačku na mapi.|Location is unavailable right now. Try again or choose a point on the map.|Der Standort ist derzeit nicht verfügbar. Versuche es erneut oder wähle einen Punkt auf der Karte.
Mapa je informativna. Ne prikazujemo neprovjerena vremena prolaska i dolaska.|The map is for reference only. We do not display unverified stop and arrival times.|Die Karte dient der Orientierung. Nicht bestätigte Durchfahrts- und Ankunftszeiten werden nicht angezeigt.
Mapa odabranog putovanja|Map of the selected journey|Karte der gewählten Fahrt
Moja lokacija je označena. Preciznost GPS uređaja: oko|My location is marked. GPS accuracy: about|Mein Standort ist markiert. GPS-Genauigkeit: etwa
Moja lokacija|My location|Mein Standort
Na podržanom Android uređaju možeš očitati broj NDEF zapisa. Ovo nije provjera stanja kartice.|On a supported Android device you can read the number of NDEF records. This does not check your card balance.|Auf einem unterstützten Android-Gerät kannst du die Anzahl der NDEF-Datensätze lesen. Dies ist keine Guthabenprüfung.
Nazad na polaske|Back to departures|Zurück zu den Abfahrten
Nazad na putovanje|Back to journey|Zurück zur Fahrt
Nedjelja / praznik · redukovano|Sunday / holiday · reduced|Sonntag / Feiertag · reduziert
Nedjelja / praznik|Sunday / holiday|Sonntag / Feiertag
Neki zapisi nisu potpuno prepoznati. Raspored može biti nepotpun.|Some entries could not be fully recognized. The timetable may be incomplete.|Einige Einträge konnten nicht vollständig erkannt werden. Der Fahrplan kann unvollständig sein.
Nema očitanih polazaka za ovaj raspored.|No recorded departures for this schedule.|Keine erfassten Abfahrten für diesen Fahrplan.
Nema potvrđene planirane veze u odabranom terminu.|No confirmed scheduled connection at the selected time.|Keine bestätigte planmäßige Verbindung zur gewählten Zeit.
Nema pronađene veze sa pouzdano povezanim smjerom i polaskom za|No connection with a reliably matched direction and departure was found for|Keine Verbindung mit zuverlässig zugeordneter Richtung und Abfahrt gefunden für
Nema rezultata u ovoj grupi. Promijeni grupu ili pretragu.|No results in this group. Change the group or your search.|Keine Ergebnisse in dieser Gruppe. Ändere die Gruppe oder die Suche.
Nema sljedećeg pouzdano očitanog polaska danas|No further reliably recorded departure today|Heute keine weitere zuverlässig erfasste Abfahrt
Netačan polazak|Incorrect departure|Falsche Abfahrt
Netačno stajalište|Incorrect stop|Falsche Haltestelle
Od stajališta do odredišta|From stop to destination|Von der Haltestelle zum Ziel
Odaberi svoju lokaciju ili tačku na mapi za procjenu hoda do stajališta.|Select your location or a point on the map to estimate walking time to the stop.|Wähle deinen Standort oder einen Kartenpunkt, um den Fußweg zur Haltestelle zu schätzen.
Odabrana lokacija je udaljena od ove linije. Provjeri drugo stajalište.|Your selected location is far from this route. Check a different stop.|Dein gewählter Ort liegt weit von dieser Linie entfernt. Prüfe eine andere Haltestelle.
Odabrani raspored|Selected timetable|Gewählter Fahrplan
Odredište je izabrano. Odaberi polazište.|Destination selected. Choose a starting point.|Ziel gewählt. Wähle einen Startpunkt.
Opcije putovanja|Journey options|Verbindungsoptionen
Opiši svoj prijedlog ili problem…|Describe your suggestion or problem…|Beschreibe deinen Vorschlag oder dein Problem…
Osvježi moju lokaciju|Refresh my location|Meinen Standort aktualisieren
Ovaj polazak ima posebnu oznaku ili je nesigurno očitan.|This departure has a special annotation or uncertain reading.|Diese Abfahrt hat einen besonderen Hinweis oder eine unsichere Angabe.
Ovaj preglednik ne podržava Web NFC. Otvori stranicu u Chromeu na Android telefonu s uključenim NFC-om.|This browser does not support Web NFC. Open the site in Chrome on an Android phone with NFC enabled.|Dieser Browser unterstützt Web NFC nicht. Öffne die Seite in Chrome auf einem Android-Handy mit aktiviertem NFC.
Ovaj preglednik ne podržava određivanje lokacije.|This browser does not support geolocation.|Dieser Browser unterstützt keine Standortbestimmung.
Očitaj NFC karticu|Read NFC card|NFC-Karte lesen
Očitavanje nije uspjelo. Provjeri podržava li kartica NDEF.|Reading failed. Check whether the card supports NDEF.|Lesen fehlgeschlagen. Prüfe, ob die Karte NDEF unterstützt.
Pješačenje|Walking|Fußweg
Planirani dolazak|Scheduled arrival|Geplante Ankunft
Planirani terminalni polazak|Scheduled terminal departure|Planmäßige Abfahrt an der Endhaltestelle
Podijeli poruku|Share message|Nachricht teilen
Pokušaj ponovo|Try again|Erneut versuchen
Polasci sa|Departures from|Abfahrten von
Polasci|Departures|Abfahrten
Polazište i odredište su označeni na mapi.|Starting point and destination are marked on the map.|Startpunkt und Ziel sind auf der Karte markiert.
Polazište i odredište su preblizu. Izaberi drugo odredište.|The start and destination are too close. Choose another destination.|Start und Ziel liegen zu nah beieinander. Wähle ein anderes Ziel.
Polazište je izabrano. Odaberi odredište.|Starting point selected. Choose a destination.|Startpunkt gewählt. Wähle ein Ziel.
Poruka je kopirana.|Message copied.|Nachricht kopiert.
Prema procjeni, ovaj polazak ne možeš stići ako krećeš sada.|Based on the estimate, you cannot catch this departure if you leave now.|Nach der Schätzung erreichst du diese Abfahrt nicht, wenn du jetzt losgehst.
Presjedanje do|Transfer to|Umstieg zu
Prigradska linija|Suburban route|Umlandlinie
Prijedlog za BL Go|Suggestion for BL Go|Vorschlag für BL Go
Prijedlog|Suggestion|Vorschlag
Prikazan je samo dio trase za koji imamo dostupnu geometriju. Krajnji dio linije nije potvrđen.|Only the part of the route with available geometry is shown. The last part of the route is unconfirmed.|Nur der Streckenabschnitt mit verfügbarer Geometrie wird angezeigt. Der letzte Teil der Linie ist nicht bestätigt.
Prikaži manje|Show less|Weniger anzeigen
Prisloni NFC karticu uz poleđinu telefona i dozvoli očitavanje.|Hold the NFC card against the back of your phone and allow reading.|Halte die NFC-Karte an die Rückseite des Handys und erlaube das Lesen.
Pristup lokaciji nije dozvoljen. Izaberi tačku na mapi.|Location access was denied. Select a point on the map.|Standortzugriff nicht erlaubt. Wähle einen Punkt auf der Karte.
Problem sa sajtom|Website issue|Website-Problem
Procijenjeni dolazak|Estimated arrival|Geschätzte Ankunft
Procjena pješačenja|Estimated walking|Geschätzter Fußweg
Procjena:|Estimate:|Schätzung:
Promijeni pretragu|Change search|Suche ändern
Pronađene su planirane veze.|Scheduled connections found.|Planmäßige Verbindungen gefunden.
Provjera NFC kompatibilnosti|NFC compatibility check|NFC-Kompatibilitätsprüfung
Provjeri NFC i dozvoli pristup u pregledniku.|Check NFC and allow access in the browser.|Prüfe NFC und erlaube den Zugriff im Browser.
Radni dan · redukovano|Weekday · reduced|Werktag · reduziert
Radni dan|Weekday|Werktag
Raspored|Schedule|Fahrplan
Red vožnje i dostupna geometrija smjera nisu potpuno usklađeni.|The timetable and available route geometry do not fully match.|Fahrplan und verfügbare Richtungsgeometrie stimmen nicht vollständig überein.
Redovni|Regular|Regulär
Redukovani|Reduced|Reduziert
Sljedeći planirani polazak|Next scheduled departure|Nächste planmäßige Abfahrt
Smjer|Direction|Richtung
Stajališta i putanja su orijentacioni. Iscrtana pješačka veza ne predstavlja potvrđenu stazu.|Stops and route geometry are approximate. The drawn walking link is not a verified path.|Haltestellen und Strecke sind ungefähr. Der eingezeichnete Fußweg ist kein bestätigter Weg.
Stajališta i vrijeme prolaska|Stops and passing times|Haltestellen und Durchfahrtszeiten
Stajalište|Stop|Haltestelle
Subota · redukovano|Saturday · reduced|Samstag · reduziert
Subota|Saturday|Samstag
Sva vremena osim očitanih terminalnih polazaka su procjene prema dužini trase; moguće su izmjene rasporeda, gužve i odstupanja. Posebni/nesigurno očitani polasci nisu uključeni u automatske prijedloge.|All times other than recorded terminal departures are route-length estimates; schedule changes, congestion and differences are possible. Special or uncertain departures are excluded from automatic suggestions.|Alle Zeiten außer erfassten Endhaltestellenabfahrten sind Schätzungen anhand der Streckenlänge; Fahrplanänderungen, Stau und Abweichungen sind möglich. Sonderfahrten oder unsichere Abfahrten sind von automatischen Vorschlägen ausgeschlossen.
Svi polasci|All departures|Alle Abfahrten
Tačke su izabrane. Možeš ih promijeniti ili pronaći rutu.|Points selected. Change them or find a journey.|Punkte gewählt. Ändere sie oder suche eine Verbindung.
Terminalni polazak:|Terminal departure:|Abfahrt an der Endhaltestelle:
Trasa i stajališta|Route and stops|Strecke und Haltestellen
Trase su prema dostupnoj geometriji. Isprekidane veze označavaju samo procijenjeno pješačenje, ne potvrđenu stazu. Nema GPS dolazaka uživo.|Routes use available geometry. Dashed lines indicate estimated walking only, not verified paths. No live GPS arrivals.|Die Linienverläufe beruhen auf verfügbarer Geometrie. Gestrichelte Linien kennzeichnen geschätzte Fußwege, keine bestätigten Wege. Keine GPS-Echtzeitankünfte.
Tražim najbolja planirana putovanja…|Searching for the best scheduled journeys…|Beste planmäßige Verbindungen werden gesucht…
Tražim tvoju lokaciju…|Finding your location…|Dein Standort wird gesucht…
Ukrcaj oko|Board at about|Einstieg ca.
Ukupno|Total|Gesamt
Ulazak na|Board at|Einstieg an
Ulazno stajalište|Boarding stop|Einstiegshaltestelle
Ulaz:|Board:|Einstieg:
Ulaz|Board|Einstieg
Vožnja|Ride|Fahrt
Vrsta poruke|Message type|Nachrichtentyp
međustajališta|intermediate stops|Zwischenhaltestellen
na istoj ili neposrednoj lokaciji|at or very near this location|am selben oder nahegelegenen Ort
pol.|dep.|Abf.
svježih pozicija vozila. Planirana vremena u planerima i dalje nisu GPS procjene dolaska.|recent vehicle locations. Journey times are still schedule-based, not GPS arrival estimates.|aktuelle Fahrzeugpositionen. Die Fahrzeiten sind weiterhin fahrplanbasiert, keine GPS-Ankunftsschätzungen.
vazdušno|as the crow flies|Luftlinie
· 2 min rezerve|· 2 min buffer|· 2 Min. Puffer
· do ulaza|· to boarding stop|· zur Einstiegshaltestelle
· orijentaciona tačka|· approximate point|· ungefährer Punkt
· otvori detalje i mapu|· open details and map|· Details und Karte öffnen
· vožnja|· ride|· Fahrt
Čekanje na autobus|Waiting for the bus|Warten auf den Bus
Čekanje|Waiting|Wartezeit
Čita se samo broj NDEF zapisa. Nema naplate ni provjere salda.|Only the number of NDEF records is read. There is no payment or balance check.|Nur die Anzahl der NDEF-Datensätze wird gelesen. Es erfolgt weder Zahlung noch Guthabenprüfung.
Otvori ovaj polazak|Open this departure|Diese Abfahrt öffnen
Omiljena linija|Favorite route|Lieblingslinie
Polazak u|Departure at|Abfahrt um
1 presjedanje|1 transfer|1 Umstieg
Direktno|Direct|Direkt
Oko|About|Etwa
oko|about|ca.
procijenjeno|estimated|geschätzt
kretanje|departure|Abfahrt
u|at|um
Sa|From|Von
Linija|Route|Linie
(+1 dan)|(+1 day)|(+1 Tag)
Lokalno vrijeme u Banjoj Luci|Local time in Banja Luka|Ortszeit in Banja Luka
Sati|Hours|Stunden
Minute|Minutes|Minuten
Sada|Now|Jetzt
Simulacija|Simulation|Simulation
DEMO · SIMULACIJA|DEMO · SIMULATION|DEMO · SIMULATION
BL Go – simulacija javnog prevoza|BL Go – public transport simulation|BL Go – Nahverkehrssimulation
Vrsta prevoza|Transport mode|Verkehrsmittel
Autobus|Bus|Bus
Tramvaj|Tram|Straßenbahn
Tramvaj · U pripremi|Tram · Coming soon|Straßenbahn · In Vorbereitung
Buduće tramvajske linije i red vožnje biće dostupni kada budu potvrđeni.|Future tram routes and timetables will be available once confirmed.|Zukünftige Straßenbahnlinien und Fahrpläne werden nach Bestätigung verfügbar sein.
Buduće linije · U pripremi|Future routes · Coming soon|Zukünftige Linien · In Vorbereitung
Mapa simuliranog prevoza|Simulated transport map|Karte des simulierten Nahverkehrs
Odabrana trasa|Selected route|Gewählte Strecke
Izaberi liniju, smjer i polazak.|Choose a route, direction and departure.|Wähle Linie, Richtung und Abfahrt.
Cijela trasa|Full route|Gesamte Strecke
Odabrano vozilo|Selected vehicle|Gewähltes Fahrzeug
Nema potvrđenih polazaka|No confirmed departures|Keine bestätigten Abfahrten
Izaberi drugi dan ili smjer.|Choose another day or direction.|Wähle einen anderen Tag oder eine andere Richtung.
Pratiš jedan odabrani polazak.|You are tracking one selected departure.|Du verfolgst eine ausgewählte Abfahrt.
Linija|Route|Linie
Smjer|Direction|Richtung
Polazak|Departure|Abfahrt
Isprobaj kako će izgledati prikaz vozila kada povežemo vlastite GPS uređaje.|Preview how vehicle tracking will look once we connect our own GPS devices.|Sieh dir an, wie die Fahrzeugortung aussehen wird, sobald unsere eigenen GPS-Geräte angebunden sind.
Simulirano vrijeme|Simulated time|Simulationszeit
Datum simulacije|Simulation date|Simulationsdatum
Vrijeme simulacije|Simulation time|Simulationszeit
Brzina|Speed|Geschwindigkeit
Kašnjenje (primjer)|Delay (example)|Verspätung (Beispiel)
Bez kašnjenja|No delay|Keine Verspätung
Pokreni|Play|Starten
Pauziraj|Pause|Pause
Ponovo|Restart|Neustart
Ovo su demonstraciona vozila. Položaji su simulirani iz reda vožnje i dostupne trase, a ne stvarni GPS podaci.|These are demonstration vehicles. Positions are simulated from the timetable and available route, not actual GPS data.|Dies sind Demonstrationsfahrzeuge. Die Positionen werden aus Fahrplan und verfügbarer Strecke simuliert, nicht aus echten GPS-Daten.
Mapa simuliranih autobusa|Map of simulated buses|Karte simulierter Busse
DEMO · nije uživo|DEMO · not live|DEMO · nicht live
Vozila u simulaciji|Simulated vehicles|Simulierte Fahrzeuge
Učitavam simulaciju…|Loading simulation…|Simulation wird geladen…
Isprobaj simulaciju|Try the simulation|Simulation ausprobieren
Demonstracione gradske linije|Sample urban routes|Beispiel-Stadtlinien
Sljedeće stajalište:|Next stop:|Nächste Haltestelle:
Simulirano kašnjenje:|Simulated delay:|Simulierte Verspätung:
Prikaz simuliranih pozicija prema odabranom vremenu.|Showing simulated positions at the selected time.|Simulierte Positionen zur gewählten Zeit.
Nema simuliranih vozila u ovom terminu. Izaberi drugo vrijeme.|No simulated vehicles at this time. Choose a different time.|Keine simulierten Fahrzeuge zu dieser Zeit. Wähle eine andere Zeit.
Demo vrijeme|Demo time|Demo-Zeit
Simuliraj ovaj polazak|Simulate this departure|Diese Abfahrt simulieren
Pređeni dio trase|Travelled route|Zurückgelegte Strecke
Preostali dio trase|Remaining route|Verbleibende Strecke
Sve trase|All routes|Alle Strecken
Izaberi vozilo za praćenje jedne trase od polazišta do odredišta.|Select a vehicle to follow its route from start to finish.|Wähle ein Fahrzeug, um seine Strecke vom Start bis zum Ziel zu verfolgen.
Napredak:|Progress:|Fortschritt:
Čeka polazak|Awaiting departure|Wartet auf Abfahrt
Vozilo stiglo|Vehicle has arrived|Fahrzeug angekommen
Prikazan je dostupni dio trase.|Available route segment shown.|Verfügbarer Streckenabschnitt angezeigt.
Planer|Planner|Routenplaner
Stajališta|Stops|Haltestellen
Aplikacija|App|App
Demo|Demo|Demo
Karte · u pripremi|Tickets · coming later|Tickets · in Vorbereitung
Karte u pripremi|Ticketing pending|Ticketing in Vorbereitung
Filteri mape|Map filters|Kartenfilter
Planiranje|Planning|Planung
Istraži mrežu|Explore network|Netz erkunden
Mreža|Network|Netz
Izdvojene linije|Featured lines|Ausgewählte Linien
Sve linije (56)|All routes (56)|Alle Linien (56)
Gradske (24)|Urban (24)|Stadtlinien (24)
Prigradske (32)|Suburban (32)|Umlandlinien (32)
Sve iz grupe|All in group|Alle in Gruppe
Izaberi liniju ili stajalište za detalje.|Select a route or stop for details.|Wähle eine Linie oder Haltestelle für Details.
isprekidane trase su orijentacione.|dashed routes are approximate.|gestrichelte Linien sind ungefähre Verläufe.
Stajališta i naredni polasci|Stops and upcoming departures|Haltestellen und nächste Abfahrten
Pronađi autobusko stajalište i pogledaj linije koje ga opslužuju.|Find a bus stop and see the routes serving it.|Finde eine Bushaltestelle und die Linien, die dort halten.
Najbliža stajališta|Nearest stops|Nächste Haltestellen
Pretraži stajališta|Search stops|Haltestellen suchen
Sva stajališta|All stops|Alle Haltestellen
U blizini|Nearby|In der Nähe
Omiljena|Favorites|Favoriten
Omiljeno stajalište|Favorite stop|Favorisierte Haltestelle
Prikaži više stajališta|Show more stops|Weitere Haltestellen
Dozvoli lokaciju da pronađeš najbliža stajališta.|Allow location access to find the nearest stops.|Erlaube den Standortzugriff, um die nächsten Haltestellen zu finden.
Sačuvaj stajalište dodirom na srce.|Tap the heart to save a stop.|Tippe auf das Herz, um eine Haltestelle zu speichern.
Nema stajališta za odabrani filter.|No stops match your filter.|Keine Haltestellen für diesen Filter.
lokacije mogu biti orijentacione|locations may be approximate|Standorte können ungenau sein
udaljenost vazdušnom linijom|straight-line distance|Luftlinienentfernung
Odavde putujem|Depart from here|Von hier abfahren
Putujem ovdje|Travel here|Hierhin fahren
Podijeli stajalište|Share stop|Haltestelle teilen
Podijeli liniju|Share route|Linie teilen
Mapa stajališta|Stop map|Haltestellenkarte
Orijentaciona tačka; lokacija nije terenski potvrđena.|Approximate point; location has not been field-verified.|Ungefährer Punkt; Standort nicht vor Ort bestätigt.
Prikazane trase i stajališta mogu odstupati.|Displayed routes and stops may differ.|Angezeigte Linienverläufe und Haltestellen können abweichen.
QR kod stajališta|Stop QR code|QR-Code der Haltestelle
Skeniraj za direktan pristup ovom stajalištu. Pristup sajtu i dalje može zahtijevati dozvolu.|Scan to open this stop directly. Site access may still require permission.|Scanne für direkten Zugriff auf diese Haltestelle. Der Websitezugriff kann weiter eine Freigabe erfordern.
Preuzmi QR kod|Download QR code|QR-Code herunterladen
Naredni polasci|Upcoming departures|Nächste Abfahrten
Prikaz|View|Ansicht
Cijeli dan|All day|Ganzer Tag
Vrijeme na međustajalištu je procjena iz terminalnog reda vožnje, ne GPS podatak uživo. Posebni ili nesigurno očitani polasci nisu uključeni.|Intermediate stop times are estimates from terminal schedules, not live GPS data. Special or uncertain departures are excluded.|Zeiten an Zwischenhaltestellen sind Schätzungen aus dem Endstellenfahrplan, keine GPS-Livedaten. Besondere oder unsichere Abfahrten sind ausgeschlossen.
Procjena|Estimated|Geschätzt
Terminal|Terminal|Endstelle
Iz terminala:|From terminal:|Ab Endstelle:
· prema|· towards|· Richtung
Krajnje stajalište|Terminus|Endhaltestelle
Smjer nije dovoljno potvrđen za procjenu vremena.|This direction is not sufficiently verified to estimate times.|Diese Richtung ist für eine Zeitschätzung nicht ausreichend bestätigt.
Autobus završava vožnju na ovom stajalištu.|The bus terminates at this stop.|Der Bus endet an dieser Haltestelle.
Otvori liniju|Open route|Linie öffnen
Nema narednih pouzdano očitanih polazaka u ovom režimu.|No further reliably digitized departures for this schedule.|Keine weiteren zuverlässig digitalisierten Abfahrten für diesen Fahrplan.
Prvi:|First:|Erste:
Posljednji:|Last:|Letzte:
Djelimična geometrija.|Partial route geometry.|Teilweise Liniengeometrie.
Neki posebni ili nesigurni zapisi su izostavljeni.|Some special or uncertain records are excluded.|Einige besondere oder unsichere Einträge wurden ausgelassen.
Za ovu tačku nema usklađenih podataka o smjerovima. Pogledaj dostupne linije u redu vožnje.|No matched direction data for this point. See available routes in the timetable.|Keine passenden Richtungsdaten für diesen Punkt. Verfügbare Linien im Fahrplan ansehen.
Preuzmi raspored stajališta|Download stop timetable|Haltestellenfahrplan herunterladen
Nazad na stajalište|Back to stop|Zurück zur Haltestelle
Preuzmi redove vožnje (CSV)|Download timetables (CSV)|Fahrpläne herunterladen (CSV)
Za pregled bez interneta|For offline viewing|Zur Offline-Ansicht
Snimak digitalizovanih podataka: 24.12.2026. Datum važenja pojedinačnih rasporeda nije ponovo potvrđen.|Digitized data snapshot: 24 Dec 2026. Individual timetables have not been revalidated.|Digitalisierter Datenstand: 24.12.2026. Einzelne Fahrpläne wurden nicht erneut bestätigt.
Samo omiljene linije i stajališta|Only favorite routes and stops|Nur favorisierte Linien und Haltestellen
Izvor obavještenja još nije povezan. Ovo nije potvrda da saobraćaj teče bez poteškoća.|The alert feed is not yet connected. This is not confirmation that services are running normally.|Die Meldungsquelle ist noch nicht verbunden. Dies bestätigt keinen störungsfreien Betrieb.
Nema potvrđenih aktivnih obavještenja za odabrani filter.|No verified active alerts for this filter.|Keine bestätigten aktiven Meldungen für diesen Filter.
Potvrđeni aktivni podaci|Verified active data|Bestätigte aktive Daten
BL Go u tvom džepu.|BL Go in your pocket.|BL Go für die Hosentasche.
Planiraj put, pronađi stajalište i prati svoje omiljene linije i na telefonu. Razvijamo mobilnu aplikaciju sa zajedničkim BL Go podacima.|Plan a trip, find a stop and follow your favorite routes on your phone. We are developing a mobile app using shared BL Go data.|Plane eine Fahrt, finde eine Haltestelle und verfolge deine Favoriten am Handy. Wir entwickeln eine App mit gemeinsamen BL Go Daten.
Mobilna aplikacija u razvoju|Mobile app in development|Mobile App in Entwicklung
Koristi BL Go na webu|Use BL Go on the web|BL Go im Web nutzen
Podijeli BL Go|Share BL Go|BL Go teilen
Linkovi za instalaciju biće dostupni nakon objave aplikacije.|Installation links will be available after the app is released.|Installationslinks folgen nach Veröffentlichung der App.
Pregled dostupnih BL Go web usluga na telefonu|Preview of available BL Go web services on a phone|Vorschau der BL Go Webdienste auf dem Handy
Pregled web usluga|Web services preview|Webdienst-Vorschau
NFC kartica · demonstracija|NFC card · demonstration|NFC-Karte · Demonstration
Link je podijeljen.|Link shared.|Link geteilt.
Link je kopiran.|Link copied.|Link kopiert.
Kopiraj ovaj link:|Copy this link:|Diesen Link kopieren:
Stajalište nije pronađeno|Stop not found|Haltestelle nicht gefunden
Link više ne odgovara ovom snimku podataka. Pretraži aktuelna stajališta.|The link no longer matches this data snapshot. Search current stops.|Der Link passt nicht mehr zu diesem Datenstand. Suche aktuelle Haltestellen.
`.trim().split('\n').map(r=>r.split('|')).filter(r=>r.length===3);
 const exact=new Map(rows.map(r=>[r[0],r]));
 // Only complete messages or recognized dynamic fragments are replaced. This
 // keeps official Latin stop/route names intact in English and German.
 const fragmentKeys=new Set(['isprekidane trase su orijentacione.','lokacije mogu biti orijentacione','udaljenost vazdušnom linijom','Iz terminala:','· prema','Krajnje stajalište','Prvi:','Posljednji:','Potvrđeni aktivni podaci','Prikazane trase i stajališta mogu odstupati.','+ rezerva za presjedanje','poseban ili nesiguran','Pokušaj drugo vrijeme, obližnje stajalište ili uključi presjedanje.','Nema pronađene veze sa pouzdano povezanim smjerom i polaskom za','Gradska linija','Prigradska linija','Linija','Omiljena linija','Polazak u','Procjena:','Do stajališta','Presjedanje do','Ukrcaj oko','· vožnja','Terminalni polazak:','Ulazak na','Izlazak na','Ulaz:','Izlaz:','Moja lokacija je označena. Preciznost GPS uređaja: oko','Moja lokacija','Polazište na mapi','Odredište na mapi','svježih pozicija vozila. Planirana vremena u planerima i dalje nisu GPS procjene dolaska.','· do ulaza','· otvori detalje i mapu','· orijentaciona tačka','· 2 min rezerve','na istoj ili neposrednoj lokaciji','međustajališta','pol.','vazdušno','Oko','oko','procijenjeno','kretanje','Sa','Svi polasci','1 presjedanje','Direktno','(+1 dan)','Kartica je očitana. Broj NDEF zapisa:','Sljedeće stajalište:','Napredak:','Polazište','Odredište','Čeka polazak','Vozilo stiglo','Prikazan je dostupni dio trase.','Simulirano kašnjenje:','Bez kašnjenja','Radni dan · redukovano','Nedjelja / praznik · redukovano','Subota · redukovano','Radni dan','Nedjelja / praznik','Subota']);
 const escapeRegex=v=>v.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
 const fragments=[...fragmentKeys].filter(k=>exact.has(k)).sort((a,b)=>b.length-a.length);
 // ASCII punctuation on either side is allowed, but avoid replacing text inside names.
 const re=new RegExp('(?<![\\p{L}\\p{N}])(?:'+fragments.map(escapeRegex).join('|')+')(?![\\p{L}\\p{N}])','gu');
 const alphabet={a:'а',b:'б',c:'ц',č:'ч',ć:'ћ',d:'д',đ:'ђ',e:'е',f:'ф',g:'г',h:'х',i:'и',j:'ј',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',š:'ш',t:'т',u:'у',v:'в',z:'з',ž:'ж',lj:'љ',nj:'њ',dž:'џ'};
 function cyr(s){return s.replace(/BL Go|OpenStreetMap|GeoNames|OSRM|ODbL|GPS|NFC|NDEF|Web|Android|Chrome|DEMO|FAQ|[0-9]+[A-Z]+|[dD][žŽ]|[lL][jJ]|[nN][jJ]|[a-zA-ZčćđšžČĆĐŠŽ]/g,m=>{let x=alphabet[m.toLowerCase()];return x?(m[0]===m[0].toUpperCase()?x.toUpperCase():x):m})}
 let language='sr-Latn';try{let v=localStorage.blgoLanguage;if(['sr-Latn','sr-Cyrl','en','de'].includes(v))language=v}catch{}
 const callbacks=[],records=new WeakMap(),attributes=new WeakMap();
 function translate(value,lang=language){
  let s=String(value??'');if(lang==='sr-Latn')return s;if(lang==='sr-Cyrl')return cyr(s);
  let trim=s.trim(),r=exact.get(trim),idx=lang==='en'?1:2;if(r)return s.replace(trim,r[idx]);
  return s.replace(re,k=>exact.get(k)?.[idx]||k).replace(/(\d{1,2}\.\d{1,2}\.\d{4}\.?) u (\d{2}:\d{2})/g,(_,d,t)=>d+(lang==='en'?' at ':' um ')+t);
 }
 function exempt(e){return !e||e.closest?.('[data-no-i18n],script,style,code,pre')}
 function updateText(n){
  let p=n.parentElement;if(exempt(p))return;let v=n.data;if(!v||!v.trim())return;
  let record=records.get(n);if(!record||record.out!==v)record={source:v,out:v};
  let next=translate(record.source);record.out=next;records.set(n,record);if(v!==next)n.data=next;
 }
 function updateAttrs(e){if(exempt(e))return;let rec=attributes.get(e)||{};for(let k of ['aria-label','placeholder','title','alt','content']){
   if(k==='content'&&e.getAttribute?.('name')!=='description')continue;
   let v=e.getAttribute?.(k);if(v==null||!v)continue;let old=rec[k];if(!old||old.out!==v)old={source:v,out:v};let next=translate(old.source);old.out=next;rec[k]=old;if(next!==v)e.setAttribute(k,next);
  }attributes.set(e,rec);
 }
 function apply(root){if(!root)return;if(root.nodeType===3){updateText(root);return}if(root.nodeType!==1&&root.nodeType!==9)return;if(root.nodeType===1&&exempt(root))return;if(root.nodeType===1)updateAttrs(root);for(let n of root.childNodes||[])apply(n)}
 function set(lang){if(!['sr-Latn','sr-Cyrl','en','de'].includes(lang))return;language=lang;try{localStorage.blgoLanguage=lang}catch{};if(typeof document!=='undefined'&&document.documentElement){document.documentElement.lang=lang;apply(document.documentElement);let select=document.querySelector('#language');if(select)select.value=lang}callbacks.forEach(cb=>cb(lang))}
 function init(){
   let select=document.querySelector('#language');if(select){select.value=language;select.addEventListener('change',()=>set(select.value))}
   set(language);
   if(typeof MutationObserver!=='undefined'&&document.body){
    let observer=new MutationObserver(mutations=>{for(let m of mutations){if(m.type==='characterData')updateText(m.target);else if(m.type==='attributes')updateAttrs(m.target);else for(let n of m.addedNodes)apply(n)}});
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title','alt']});
   }
 }
 // Wait until all page scripts have installed their controls and dynamic content.
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('DOMContentLoaded',init,{once:true});
 return {translate,cyr,set,onChange:cb=>callbacks.push(cb),get language(){return language},rows};
})();
if(typeof module!=='undefined')module.exports=BLi18n;
