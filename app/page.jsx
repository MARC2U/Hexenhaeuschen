import Link from "next/link";
import TownGallery from "./town-gallery";

export default function Home() {
  return (
    <>
      <header>
        <a className="brand" href="#start">
          Hexenhäuschen
        </a>
        <nav aria-label="Hauptnavigation">
          <a href="#haus">Das Haus</a>
          <a href="#ort">Dreieichenhain</a>
          <a href="#anreise">Gästeinfos</a>
          <a
            className="button"
            href="https://airbnb.com/h/hexenhaeuschendreieich"
          >
            Auf Airbnb buchen
          </a>
        </nav>
      </header>
      <main id="start">
        <section className="hero">
          <div>
            <p className="eyebrow">Ferienhaus in Dreieichenhain</p>
            <h1>
              Schräg schlafen.<span>Mitten in Dreieichenhain.</span>
            </h1>
            <p>
              Ein ganzes denkmalgeschütztes Fachwerkhaus von 1686 für euch. Die
              Burg Hayn liegt gleich um die Ecke.
            </p>
            <div className="actions">
              <a
                className="button"
                href="https://airbnb.com/h/hexenhaeuschendreieich"
              >
                Auf Airbnb buchen
              </a>
              <a href="#anreise">Anreise &amp; Parken</a>
            </div>
          </div>
          <img
            className="photo"
            alt="Das Hexenhäuschen mit blauen Fensterläden in der Alten Bogengasse 25"
            src="/bilder/hexenhaeuschen.jpg"
            fetchPriority="high"
          />
        </section>
        <section id="haus" className="split tint">
          <img
            className="photo"
            loading="lazy"
            alt="Wohnzimmer des Hexenhäuschens"
            src="https://a0.muscache.com/im/pictures/hosting/Hosting-32150605/original/f52507fa-aa92-4332-a670-3792cfca55df.jpeg?im_w=720"
          />
          <div>
            <p className="eyebrow">Das Haus</p>
            <h2>Ein Haus für euch allein.</h2>
            <p>
              Unten erwarten euch das Wohnzimmer und das Kaminzimmer. Oben
              liegen das Schlafzimmer und ein kleines Duschbad. Das Bett misst
              140 × 200 cm. Eine klassische Küche gibt es nicht. Geschirr,
              Gläser, Besteck, Wasserkocher, Kaffeemaschine und ein
              Minikühlschrank stehen euch zur Verfügung. Cafés, eine Bäckerei
              und Restaurants findet ihr gleich um die Ecke.
            </p>
            <p className="facts">
              Rund 70 m² · Für zwei Gäste · Eigener Eingang
            </p>
            <p>
              <a href="#hausfotos">Fotorundgang ansehen</a> ·{" "}
              <a href="#grundrisse">Grundrisse ansehen</a> ·{" "}
              <a href="#aufenthalt">Hinweise zum Aufenthalt</a>
            </p>
            <details>
              <summary>Was ihr vorab wissen solltet</summary>
              <p>
                Schiefe Böden und Wände, alte Balken, stellenweise weniger als
                1,90 m Deckenhöhe und ein kleines Bad gehören zum ursprünglichen
                Charakter des Hauses.
              </p>
            </details>
          </div>
        </section>
        <section id="hausfotos" aria-labelledby="hausfotos-titel">
          <h2 id="hausfotos-titel">Ein Rundgang in Bildern</h2>
          <div className="house-gallery">
            <figure>
              <img
                className="photo"
                loading="lazy"
                decoding="async"
                src="https://cf.bstatic.com/xdata/images/hotel/max300/487042467.jpg?k=9d5a1f445a42c336340a93f604b5ed0a00c8e8b887c45b3850514824fe267319&amp;o="
                alt="Das weiße Fachwerkhaus mit blauen Fensterläden an der Gasse"
              />
              <figcaption>Straßenansicht</figcaption>
            </figure>
            <figure>
              <img
                className="photo"
                loading="lazy"
                decoding="async"
                src="https://a0.muscache.com/im/pictures/hosting/Hosting-32150605/original/3fbf7597-aa02-4d98-ac48-ecd37f5d300b.jpeg?im_w=720"
                alt="Holzofen im Kaminzimmer"
              />
              <figcaption>Kaminzimmer</figcaption>
            </figure>
            <figure>
              <img
                className="photo"
                loading="lazy"
                decoding="async"
                src="https://a0.muscache.com/im/pictures/hosting/Hosting-32150605/original/2f4df38c-16e1-4f26-b439-ab4cf9a42557.jpeg?im_w=720"
                alt="Blick vom Wohnzimmer ins Kaminzimmer"
              />
              <figcaption>Wohn- und Kaminzimmer</figcaption>
            </figure>
            <figure>
              <img
                className="photo"
                loading="lazy"
                decoding="async"
                src="https://a0.muscache.com/im/pictures/hosting/Hosting-32150605/original/ac983cee-9dec-469a-8f44-77b38e82a488.jpeg?im_w=720"
                alt="Treppe zum Schlafzimmer und Bad"
              />
              <figcaption>Treppe ins Obergeschoss</figcaption>
            </figure>
            <figure>
              <img
                className="photo"
                loading="lazy"
                decoding="async"
                src="https://cf.bstatic.com/xdata/images/hotel/max500/227749045.jpg?k=f199f8887766bce022a43a36099b9431af5180b7acca44744778d3f2b96fdce7&amp;o="
                alt="Bett mit Gemälde an der Wand"
              />
              <figcaption>Schlafzimmer</figcaption>
            </figure>
            <figure>
              <img
                className="photo"
                loading="lazy"
                decoding="async"
                src="https://cf.bstatic.com/xdata/images/hotel/max500/196230570.jpg?k=272abed8737002f5439d38d502dc3aa19a9d718febd5921e9943de1673d707ab&amp;o="
                alt="Waschbecken, Toilette und Fenster im Bad"
              />
              <figcaption>Bad</figcaption>
            </figure>
          </div>
        </section>
        <section
          className="tint"
          id="grundrisse"
          aria-labelledby="grundrisse-titel"
        >
          <h2 id="grundrisse-titel">Grundrisse</h2>
          <div className="archive-photos">
            <figure>
              <details>
                <summary>Grundriss Erdgeschoss ansehen</summary>
                <img
                  className="post-motif"
                  alt="Originalgrundriss des Hexenhäuschens, Erdgeschoss"
                  src="/bilder/grundriss-erdgeschoss.jpg"
                  width="1440"
                  height="815"
                  loading="lazy"
                  decoding="async"
                />
              </details>
            </figure>
            <figure>
              <details>
                <summary>Grundriss Obergeschoss ansehen</summary>
                <img
                  className="post-motif"
                  alt="Originalgrundriss des Hexenhäuschens, Obergeschoss"
                  src="/bilder/grundriss-obergeschoss.jpg"
                  width="1440"
                  height="815"
                  loading="lazy"
                  decoding="async"
                />
              </details>
            </figure>
          </div>
        </section>
        <section
          id="historische-fotos"
          aria-labelledby="historische-fotos-titel"
        >
          <h2 id="historische-fotos-titel">Historische Aufnahmen</h2>
          <p>
            Schaut vor dem Hexenhäuschen einmal nach oben. Am Eckpfosten im
            Obergeschoss entdeckt ihr die Inschrift „ANNO 1686 IF H“. Im Giebel
            sitzt ein Feuerbock, eine verzierte Fachwerkfigur. Das Haus steht
            als Einzeldenkmal in der historischen Altstadt. An der Fassade
            hängt noch eine alte Holzleiter aus der Zeit, als das Haus zu
            einem bäuerlichen Anwesen gehörte.
          </p>
          <p>
            <a href="https://denkxweb.denkmalpflege-hessen.de/41804/">
              Eintrag im hessischen Denkmalverzeichnis
            </a>
          </p>
          <div className="archive-photos">
            <figure>
              <img
                className="post-motif"
                src="/bilder/historisch-nr25x.jpg"
                width="1018"
                height="1440"
                alt="Schwarzweißfoto zweier Fachwerkgiebel. Rechts das Hexenhäuschen mit geschlossenen Fensterläden."
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Das Hexenhäuschen und sein ehemaliges Nachbarhaus.
              </figcaption>
            </figure>
            <figure>
              <img
                className="post-motif"
                src="/bilder/historisch-nr21.jpg"
                width="1018"
                height="1440"
                alt="Schwarzweißfoto von drei Frauen und einem Kind vor einem Fachwerkhaus. Im oberen Fenster lehnt ein Mann."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Die Alte Bogengasse 21</figcaption>
            </figure>
          </div>
        </section>
        <section className="split">
          <div>
            <p className="eyebrow">Eure Gastgeber</p>
            <h2>Wir sind Heike &amp; Marc.</h2>
          </div>
          <div>
            <p>
              Wir wohnen gleich nebenan und freuen uns, euch persönlich zu
              begrüßen. Vor eurer Anreise schicken wir euch Infos zum Haus und
              unsere persönlichen Empfehlungen für Frühstück, Restaurants,
              Veranstaltungen, Verkehrsverbindungen und Ausflüge. Während eures
              Aufenthalts habt ihr eure Ruhe. Wenn ihr etwas braucht oder einen
              Tipp möchtet, sind wir schnell erreichbar.
            </p>
            <p>
              Seit über sechs Jahren sind wir Airbnb-Superhosts. Marc engagiert
              sich außerdem als Airbnb Ambassador und Community Leader für
              Hessen.
            </p>
            <p>
              Wenn ihr vorab einen Tisch reservieren oder eine Stadtführung
              organisieren möchtet, sprecht uns gerne an. Im Haus haben wir
              schon Arbeiten von Sophie Klein und aus Uli Gaspers Reihe
              „Enclosures“ gezeigt. Fragt uns gerne, was gerade hängt.
            </p>
          </div>
          <div
            className="guest-ratings"
            id="bewertungen"
            aria-labelledby="bewertungen-titel"
          >
            <h3 id="bewertungen-titel">Das sagen unsere Gäste</h3>
            <ul>
              <li>
                <strong>4,9 von 5</strong> auf Airbnb. Das Hexenhäuschen ist
                Gästefavorit und gehört laut Airbnb zu den besten 5&nbsp;% der
                infrage kommenden Unterkünfte.{" "}
                <a href="https://www.airbnb.de/rooms/32150605#reviews">
                  Bewertungen auf Airbnb lesen
                </a>
              </li>
              <li>
                <strong>Seit sechs Jahren durchgehend über 9 von 10</strong> auf
                Booking.com, nach Angaben von Heike und Marc.{" "}
                <a href="https://www.booking.com/hotel/de/hexenhauschen-dreieichenhain.de.html#tab-reviews">
                  Bewertungen auf Booking.com lesen
                </a>
              </li>
            </ul>
          </div>
        </section>
        <section id="ort" className="split tint">
          <div>
            <p className="eyebrow">Rund ums Haus</p>
            <h2>Dreieichenhain entdecken.</h2>
            <img
              className="post-motif wall-logo"
              src="/bilder/hexenhaeuschen-metalllogo.jpg"
              width="1080"
              height="810"
              alt="Metalllogo des Hexenhäuschens mit Fachwerksilhouette vor der Burgmauer"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p>
              Von der historischen Altstadt mit Burg Hayn bis zum Spaziergang am
              Paddelteich findet ihr viele Ziele in der Nähe. Hier sind unsere
              Tipps für euren Aufenthalt.
            </p>
            <div className="actions">
              <a href="#essen-einkaufen">Essen &amp; einkaufen</a>
              <a href="#ausfluege">Ausflüge &amp; Sehenswürdigkeiten</a>
              <a href="#feste">Feste &amp; Feiern</a>
              <a href="#ortsgalerie">Fotogalerie</a>
            </div>
          </div>
          <aside className="travel-note">
            <h3>Dreieich im Airbnb-Sommertrend</h3>
            <p>
              Dreieich stand für den Sommer 2026 auf Platz zwei der von Airbnb
              ausgewerteten naturnahen Reiseziele in Deutschland, gemessen am
              Zuwachs der Suchanfragen gegenüber dem Vorjahr.
            </p>
            <a href="https://news.airbnb.com/de/airbnb-analyse-diese-deutschen-reiseziele-haben-fuer-den-sommer-2026-besonders-stark-an-beliebtheit-gewonnen">
              Airbnb-Auswertung zum Sommer 2026
            </a>
          </aside>
          <figure className="aerial-photo" id="luftbild">
            <img
              src="/bilder/altstadt-dreieichenhain.jpg"
              width="1403"
              height="992"
              loading="lazy"
              decoding="async"
              alt="Luftbild der grünen Dreieichenhainer Altstadt mit Burg Hayn und einem grünen Wegweiser zum Hexenhäuschen"
            />
            <figcaption>
              Das Hexenhäuschen mitten in der Altstadt von Dreieichenhain,
              umgeben von Gärten und Grün.
            </figcaption>
          </figure>
        </section>
        <section
          className="split tint"
          id="feste"
          aria-labelledby="feste-titel"
        >
          <div>
            <h2 id="feste-titel">Feiern in Dreieichenhain</h2>
            <p>
              Vom Hexenhäuschen aus erreicht ihr die Haaner Kerb, das Burgfest
              mit Handwerkermarkt, die Burgfestspiele, „Jazz in der Burg“,
              den Töpfermarkt und den Weihnachtsmarkt zu Fuß.
            </p>
            <p>
              Ihr plant selbst eine Hochzeit, einen Geburtstag oder ein
              Familienfest? Die Burg Hayn ist nur rund 150 Meter entfernt. Für
              eure Feier könnt ihr dort zum Beispiel den Burgkeller mieten und
              anschließend gleich um die Ecke im Hexenhäuschen übernachten.
            </p>
            <div className="actions">
              <a href="https://www.dreieich.de/freizeit-entdecken/kunst-kultur/feste-und-maerkte/">
                Feste und Märkte im Veranstaltungskalender
              </a>
              <a href="https://www.burg-mieten.de/">
                Räume auf Burg Hayn ansehen
              </a>
              <a href="#buchen">Übernachtung buchen</a>
            </div>
          </div>
          <img
            className="post-motif"
            src="/bilder/festmotiv.jpg"
            width="1440"
            height="1057"
            alt="Collage mit Burgbroschüre und Hexenhäuschen. Feiern in historischem Ambiente und um die Ecke wohnen."
            loading="lazy"
            decoding="async"
          />
        </section>
        <TownGallery>
          <h2 id="ortsgalerie-titel">Dreieichenhain in Bildern</h2>
          <div className="town-gallery">
            <figure>
              <button
                type="button"
                aria-label="Obertor bei Sonnenschein vergrößern"
              >
                <img
                  src="/bilder/dreieichenhain-2.jpg"
                  alt="Obertor bei Sonnenschein"
                  width="960"
                  height="1440"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>Obertor bei Sonnenschein</figcaption>
            </figure>
            <figure>
              <button
                type="button"
                aria-label="Burggarten im Abendlicht vergrößern"
              >
                <img
                  src="/bilder/dreieichenhain-4.jpg"
                  alt="Burggarten im Abendlicht"
                  width="960"
                  height="1440"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>Burggarten im Abendlicht</figcaption>
            </figure>
            <figure>
              <button
                type="button"
                aria-label="Hexenhäuschen zwischen blühenden Zweigen vergrößern"
              >
                <img
                  src="/bilder/dreieichenhain-14.jpg"
                  alt="Hexenhäuschen zwischen blühenden Zweigen"
                  width="960"
                  height="1440"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>Hexenhäuschen zwischen blühenden Zweigen</figcaption>
            </figure>
            <figure>
              <button
                type="button"
                aria-label="Marktstand mit Blick auf die Burg vergrößern"
              >
                <img
                  src="/bilder/dreieichenhain-22.jpg"
                  alt="Marktstand mit Blick auf die Burg"
                  width="960"
                  height="1440"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>Marktstand mit Blick auf die Burg</figcaption>
            </figure>
            <figure>
              <button
                type="button"
                aria-label="Frühlingsblüte in einer Altstadtgasse vergrößern"
              >
                <img
                  src="/bilder/dreieichenhain-7.jpg"
                  alt="Frühlingsblüte in einer Altstadtgasse"
                  width="960"
                  height="1440"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>Frühlingsblüte in einer Altstadtgasse</figcaption>
            </figure>
            <figure>
              <button
                type="button"
                aria-label="Burg Hayn und Burgkirche am Weiher vergrößern"
              >
                <img
                  src="/bilder/dreieichenhain-15.jpg"
                  alt="Burg Hayn und Burgkirche am Weiher"
                  width="960"
                  height="1440"
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <figcaption>Burg Hayn und Burgkirche am Weiher</figcaption>
            </figure>
          </div>
          <details className="town-more">
            <summary>Weitere 15 Fotos ansehen</summary>
            <div className="town-gallery">
              <figure>
                <button
                  type="button"
                  aria-label="Fachwerkgiebel vor blauem Himmel vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-13.jpg"
                    alt="Fachwerkgiebel vor blauem Himmel"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Fachwerkgiebel vor blauem Himmel</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Lichter am Obertor vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-13-obertor.jpg"
                    alt="Lichter am Obertor"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Lichter am Obertor</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Obertor und Brunnen zur blauen Stunde vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-5.jpg"
                    alt="Obertor und Brunnen zur blauen Stunde"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Obertor und Brunnen zur blauen Stunde</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Fachwerkhäuser im Abendrot vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-10.jpg"
                    alt="Fachwerkhäuser im Abendrot"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Fachwerkhäuser im Abendrot</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Blick hinauf zur Burgmauer vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-9.jpg"
                    alt="Blick hinauf zur Burgmauer"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Blick hinauf zur Burgmauer</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Abendsonne unter dem Obertor vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-21.jpg"
                    alt="Abendsonne unter dem Obertor"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Abendsonne unter dem Obertor</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Weiße Blüten vor den blauen Fensterläden vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-11.jpg"
                    alt="Weiße Blüten vor den blauen Fensterläden"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>
                  Weiße Blüten vor den blauen Fensterläden
                </figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Turmuhr unter dunklen Wolken vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-19.jpg"
                    alt="Turmuhr unter dunklen Wolken"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Turmuhr unter dunklen Wolken</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Sonnenuntergang an der Burgruine vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-8.jpg"
                    alt="Sonnenuntergang an der Burgruine"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Sonnenuntergang an der Burgruine</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Rosa Blüten vor dem Fachwerk vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-20.jpg"
                    alt="Rosa Blüten vor dem Fachwerk"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Rosa Blüten vor dem Fachwerk</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Altstadtgasse mit Blick zum Stadttor vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-17.jpg"
                    alt="Altstadtgasse mit Blick zum Stadttor"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Altstadtgasse mit Blick zum Stadttor</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Laterne an der verschneiten Mauer vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-18.jpg"
                    alt="Laterne an der verschneiten Mauer"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Laterne an der verschneiten Mauer</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Stadttor im Schnee vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-16.jpg"
                    alt="Stadttor im Schnee"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Stadttor im Schnee</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Frühlingsblüte an der Burg vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-6.jpg"
                    alt="Frühlingsblüte an der Burg"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Frühlingsblüte an der Burg</figcaption>
              </figure>
              <figure>
                <button
                  type="button"
                  aria-label="Herbstfarben am Wasser vergrößern"
                >
                  <img
                    src="/bilder/dreieichenhain-12.jpg"
                    alt="Herbstfarben am Wasser"
                    width="960"
                    height="1440"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>Herbstfarben am Wasser</figcaption>
              </figure>
            </div>
          </details>
        </TownGallery>
        <section id="essen-einkaufen" aria-labelledby="essen-titel">
          <p className="eyebrow">Unsere Empfehlungen</p>
          <h2 id="essen-titel">Essen, trinken &amp; einkaufen</h2>
          <p>
            Vom ersten Kaffee bis zum Abendessen erreicht ihr vieles zu Fuß. Für
            ein kleines Frühstück im Hexenhäuschen stehen euch Geschirr, Gläser,
            Besteck, Wasserkocher, Kaffeemaschine und Minikühlschrank zur
            Verfügung.
          </p>
          <nav aria-label="Essen und Einkaufen">
            <a href="#fruehstueck">Frühstück &amp; Cafés</a>
            <a href="#altstadtlokale">Restaurants</a>
            <a href="#mitnehmen">Zum Mitnehmen</a>
            <a href="#auswaerts-essen">In der Umgebung</a>
            <a href="#lebensmittel">Lebensmittel</a>
          </nav>
          <aside className="guest-offer">
            <h3>10 % für euch in der Gelateria Altstadt</h3>
            <p>
              In der Alten Bogengasse 37 bekommt ihr Eis, Kaffee, Kuchen, Torten
              und kleine Snacks. Zeigt für den Rabatt bitte euren Hausschlüssel
              vor.
            </p>
            <img
              className="offer-image"
              src="/bilder/gelateria-rabatt.jpg"
              width="472"
              height="334"
              loading="lazy"
              decoding="async"
              alt="Eure Gastgeber und die Gelateria Altstadt bieten Gästen des Hexenhäuschens 10 Prozent Ermäßigung."
            />
            <div className="actions">
              <a href="https://www.eiscafealtstadt.de/">
                Website der Gelateria
              </a>
              <a href="tel:+4961037339533">06103 7339533</a>
            </div>
          </aside>
          <article className="guide-group" id="fruehstueck">
            <h3>Frühstück, Kaffee, Kuchen &amp; Eis</h3>
            <ul className="venue-grid">
              <li>
                <strong>Café Cult</strong>
                <br />
                Fahrgasse 24a
                <p>
                  Frühstück, Kaffee und verschiedene asiatisch inspirierte
                  Speisen mitten in der Altstadt.
                </p>
                <a href="tel:+496103807624">06103 807624</a> ·{" "}
                <a
                  href="https://cafe-cult-dreiech.de/"
                  aria-label="Website von Café Cult"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Café Ernst</strong>
                <br />
                Solmische-Weiher-Straße 17
                <p>
                  Ideal für ein klassisches Frühstück oder um morgens Brötchen,
                  Gebäck und Kaffee zu holen.
                </p>
                <a href="tel:+496103870952">06103 870952</a>
              </li>
              <li>
                <strong>Bäckerei Weller</strong>
                <br />
                Schießbergstraße 2
                <p>Brötchen, frische Backwaren, Snacks und Kaffee.</p>
                <a href="tel:+49610384985">06103 84985</a>
              </li>
              <li>
                <strong>Bäckerei Klein</strong>
                <p>
                  Brot, Kuchen und eine Sitzecke zum Frühstücken in der
                  Dreieichenhainer Filiale.
                </p>
                <a href="https://baeckerei-klein-dreieich.de/">
                  Website der Bäckerei Klein
                </a>
              </li>
            </ul>
          </article>
          <article className="guide-group" id="altstadtlokale">
            <h3>Restaurants, Bistros &amp; Weinlokale</h3>
            <ul className="venue-grid">
              <li>
                <strong>L’Antica Sicilia</strong>
                <br />
                Fahrgasse 1
                <p>
                  Italienische und sizilianische Küche, Pizza, Pasta und
                  mediterrane Spezialitäten.
                </p>
                <a href="tel:+49610363330">06103 63330</a> ·{" "}
                <a
                  href="https://www.lanticasicilia.de/"
                  aria-label="Website von L’Antica Sicilia"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>CARIOCA Café &amp; Bistro</strong>
                <br />
                Fahrgasse 14
                <p>
                  Gemütliches Café und Bistro mit brasilianischen Einflüssen,
                  kleinen Speisen, Kaffee und Getränken. Eine schöne Alternative
                  zur klassischen deutschen und italienischen Küche.
                </p>
                <a href="tel:+491622887583">0162 2887583</a>
              </li>
              <li>
                <strong>CUVÉE Bistro – Café &amp; Wine</strong>
                <br />
                Fahrgasse 33
                <p>
                  Gemütliches Bistro mitten in der historischen Altstadt. Hier
                  erwarten Euch Kaffeespezialitäten, ausgewählte Weine, kleine
                  Gerichte und Dinner-Angebote. Auch besondere kulinarische
                  Veranstaltungen gehören zum Konzept. Ideal für einen
                  entspannten Nachmittag oder einen schönen Abend bei einem Glas
                  Wein.
                </p>
                <a href="tel:+4961038021706">06103 8021706</a> ·{" "}
                <a
                  href="https://cuvee-bistro.com/"
                  aria-label="Website von CUVÉE Bistro – Café &amp; Wine"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>La Table – Eating and Drinking</strong>
                <br />
                Fahrgasse 37
                <p>
                  Kleines Bistro mitten in der Altstadt – gut für Kaffee,
                  Kuchen, einen kleinen Lunch oder etwas Herzhaftes
                  zwischendurch.
                </p>
                <a href="tel:+496103830002">06103 830002</a>
              </li>
              <li>
                <strong>El Castillo</strong>
                <br />
                Fahrgasse 52
                <p>
                  Spanisches Restaurant mit Tapas, mediterranen Spezialitäten
                  und Grillgerichten. Schön für einen gemütlichen Abend in der
                  historischen Altstadt.
                </p>
                <a href="tel:+4961039886643">06103 9886643</a> ·{" "}
                <a
                  href="https://www.elcastillo-dreieich.de/"
                  aria-label="Website von El Castillo"
                >
                  Website
                </a>
              </li>
            </ul>
          </article>
          <article className="guide-group" id="mitnehmen">
            <h3>Pizza, Sushi &amp; zum Mitnehmen</h3>
            <ul className="venue-grid">
              <li>
                <strong>Pizzeria La Palma / Pizza Palma</strong>
                <br />
                Solmische-Weiher-Straße 27
                <p>
                  Italienische Pizzeria mit frisch zubereiteter Pizza, Pasta,
                  Lasagne, Salaten und weiteren Spezialitäten. Ihr könnt vor Ort
                  essen oder Eure Bestellung mitnehmen – ideal auch für einen
                  gemütlichen Abend im Hexenhäuschen.
                </p>
                <a href="tel:+496103830969">06103 830969</a> ·{" "}
                <a
                  href="https://www.pizza-palma.de/"
                  aria-label="Website von Pizzeria La Palma / Pizza Palma"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Sushi Kyaw</strong>
                <br />
                Solmische-Weiher-Straße 1
                <p>
                  Frisch zubereitetes Sushi, japanische Spezialitäten und
                  moderne Sushi-Kreationen. Auch zum Abholen und Liefern.
                </p>
                <a href="tel:+4961034879957">06103 4879957</a> ·{" "}
                <a
                  href="https://sushikyaw.de/"
                  aria-label="Website von Sushi Kyaw"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Delikato</strong>
                <br />
                Dreieichplatz 6
                <p>
                  Döner, Kebab, Burger und vegetarische Gerichte – unkompliziert
                  und schnell.
                </p>
                <a href="tel:+4961032024298">06103 2024298</a>
              </li>
            </ul>
          </article>
          <article className="guide-group" id="auswaerts-essen">
            <h3>Lokale in der Umgebung</h3>
            <ul className="venue-grid">
              <li>
                <strong>Haynerwirtin im Naturfreundehaus Dreieichenhain</strong>
                <br />
                Eschenweg 14
                <p>
                  Gemütliches Restaurant mit regionaler Küche und Biergarten.
                </p>
                <a href="tel:+4961039885535">06103 9885535</a> ·{" "}
                <a
                  href="https://www.haynerwirtin.de/"
                  aria-label="Website von Haynerwirtin im Naturfreundehaus Dreieichenhain"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Waldhaus Hotz</strong>
                <br />
                Koberstädter Straße 210, Langen
                <p>
                  Traditionelles Waldrestaurant mit gutbürgerlicher Küche,
                  hessischen Spezialitäten und Gartenlokal. Schön mit einem
                  Spaziergang zu verbinden.
                </p>
                <a href="tel:+49610323197">06103 23197</a> ·{" "}
                <a
                  href="https://waldhaus-hotz.com/"
                  aria-label="Website von Waldhaus Hotz"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Alte Bergmühle</strong>
                <br />
                Geißberg 25
                <p>
                  Historischer Landgasthof und Vinothek in besonderem Ambiente –
                  eine schöne Wahl für ein etwas gehobeneres Abendessen.
                </p>
                <a href="tel:+49610381858">06103 81858</a> ·{" "}
                <a
                  href="https://alte-bergmuehle.de/"
                  aria-label="Website von Alte Bergmühle"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Fischerklause / Alt Sprendlingen</strong>
                <br />
                An der Winkelsmühle 5
                <p>
                  Klassische deutsche und hessische Küche in gemütlicher
                  Gasthausatmosphäre.
                </p>
                <a href="tel:+4961035019319">06103 5019319</a>
              </li>
              <li>
                <strong>Gaststätte Birkenwald</strong>
                <br />
                Im Haag 2
                <p>
                  Traditionelle deutsche Küche und bodenständige Gastlichkeit.
                </p>
                <a href="tel:+491752339400">0175 2339400</a>
              </li>
              <li>
                <strong>Restaurant Merzenmühle</strong>
                <br />
                Koberstädter Straße 204, Langen
                <p>
                  Österreichisch geprägte Küche, traditionelles Gasthaus und
                  Biergarten.
                </p>
                <a href="tel:+49610353533">06103 53533</a> ·{" "}
                <a
                  href="https://www.merzenmuehle.de/"
                  aria-label="Website von Restaurant Merzenmühle"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>Gutsschänke Hofgut Neuhof</strong>
                <br />
                Hofgut Neuhof, Dreieich-Götzenhain
                <p>
                  Traditionelle und saisonale Küche in historischem
                  Hofgut-Ambiente. Besonders schön in Verbindung mit einem
                  Spaziergang oder Ausflug ins Grüne.
                </p>
                <a href="tel:+49610230000">06102 30000</a> ·{" "}
                <a
                  href="https://gutsschaenkeneuhof.de/"
                  aria-label="Website von Gutsschänke Hofgut Neuhof"
                >
                  Website
                </a>
              </li>
              <li>
                <strong>
                  Alte Backstube &amp; Wiesenstube – Hofgut Neuhof
                </strong>
                <br />
                Hofgut Neuhof, Dreieich-Götzenhain
                <p>
                  Eine unkompliziertere Alternative auf dem Hofgut, gut mit
                  einem Spaziergang oder Ausflug zu verbinden.
                </p>
                <a href="tel:+496102300023">06102 300023</a>
              </li>
              <li>
                <strong>TVD-Gaststätte</strong>
                <br />
                Koberstädter Straße 8
                <p>Griechische und internationale Küche am Sportgelände.</p>
                <a href="tel:+49610384771">06103 84771</a>
              </li>
            </ul>
          </article>
          <article className="guide-group" id="lebensmittel">
            <h3>Lebensmittel &amp; Getränke</h3>
            <div className="mobility-grid">
              <div>
                <h4>GERNEGRÜN</h4>
                <p>
                  Waldstraße 4, rund 150 Meter vom Haus. Der kleine
                  Lebensmittelladen führt Obst, Gemüse, Brot, Backwaren,
                  Getränke und Snacks.
                </p>
                <div className="actions">
                  <a href="https://www.gernegruen.com/">
                    Website von GERNEGRÜN
                  </a>
                  <a href="https://www.google.com/maps/search/?api=1&amp;query=GERNEGRUEN+Waldstrasse+4+63303+Dreieich">
                    Route zum Laden
                  </a>
                </div>
              </div>
              <div>
                <h4>Größere Einkäufe</h4>
                <p>
                  REWE, ALDI, Lidl, dm und Getränkemärkte findet ihr in
                  Dreieichenhain und der näheren Umgebung.
                </p>
                <a href="https://maps.app.goo.gl/YaznZyBT7FtFnWCd8">
                  Einkaufsmöglichkeiten auf der Karte
                </a>
              </div>
            </div>
            <p>
              Wenn der Minikühlschrank zu klein ist, sprecht uns an. Nach
              Möglichkeit bewahren wir zusätzliche Lebensmittel für euch in
              unserem Kühlschrank auf.
            </p>
          </article>
          <p>
            Schaut für aktuelle Öffnungszeiten und Ruhetage auf der jeweiligen
            Website nach oder ruft kurz an. Am Wochenende lohnt es sich, einen
            Tisch zu reservieren.
          </p>
          <p>
            <a href="https://www.airbnb.de/s/guidebooks?refinement_paths%5b%5d=/guidebooks/1518500&amp;s=67&amp;unique_share_id=85ff1e81-1a93-4081-9152-96a5f9a71d7c">
              Mehr Tipps in unserem Airbnb-Reiseführer
            </a>
          </p>
        </section>
        <section
          className="tint"
          id="ausfluege"
          aria-labelledby="ausfluege-titel"
        >
          <h2 id="ausfluege-titel">Ausflüge &amp; Sehenswürdigkeiten</h2>
          <p>
            Vor der Haustür beginnt die historische Altstadt. Rund 100
            denkmalgeschützte Fachwerkhäuser aus dem 16. bis 19. Jahrhundert
            stehen hier rund um die Burg Hayn. Die mittelalterliche Stadtmauer
            umschließt den alten Ortskern bis heute.
          </p>
          <div className="mobility-grid">
            <article>
              <figure className="castle-photo">
                <img
                  className="photo"
                  src="/bilder/burg-hayn.jpg"
                  loading="lazy"
                  decoding="async"
                  alt="Ruine der Burg Hayn mit Kirchturm im Abendlicht"
                />
                <figcaption>Burg Hayn in Dreieichenhain</figcaption>
              </figure>
              <h3>Burg Hayn &amp; Dreieich-Museum</h3>
              <p>
                Verbunden mit einem Bummel durch die Altstadt ist die Burg Hayn
                ein gutes erstes Ziel. Im Museum erfahrt ihr mehr über die
                Geschichte der Burg und Dreieichenhains. Dazu gibt es wechselnde
                Ausstellungen. Am Burgweiher habt ihr einen Blick auf die
                Burgkirche und die Reste des Palas. Gegenüber der Burg steht
                das ehemalige Gemeindewirtshaus „Zur Alten Burg“ aus dem
                Jahr 1553.
              </p>
              <div className="actions">
                <a href="https://de.wikipedia.org/wiki/Burg_Hayn">
                  Geschichte der Burg Hayn
                </a>
                <a href="https://dreieich-museum.de">Dreieich-Museum</a>
                <a href="https://denkxweb.denkmalpflege-hessen.de/41833/">
                  Denkmalverzeichnis zur Alten Burg
                </a>
              </div>
            </article>
            <article>
              <h3>Historische Führungen</h3>
              <p>
                Entdeckt Dreieichenhain bei einer Führung durch die Altstadt,
                mit dem Nachtwächter oder auf den Spuren der Stolpersteine.
              </p>
              <ul>
                <li>
                  <a href="https://dreieich-museum.de/de/fuehrungen/altstadt">
                    Altstadtführung
                  </a>
                </li>
                <li>
                  <a href="https://dreieich-museum.de/de/fuehrungen/nachtwaechter">
                    Nachtwächterführung
                  </a>
                </li>
                <li>
                  <a href="https://dreieich-museum.de/de/fuehrungen/stolpersteine">
                    Stolperstein-Führung
                  </a>
                </li>
              </ul>
              <a href="https://www.dreieich.de/freizeit-entdecken/sehenswertes-besichtigen/stadtfuehrungen-rundgaenge/">
                Weitere Stadtführungen und Rundgänge
              </a>
            </article>
            <article>
              <h3>Spaziergänge &amp; Radtouren</h3>
              <ul>
                <li>
                  <strong>Stangenpyramide</strong> · weiter Blick über die
                  Rhein-Main-Region
                </li>
                <li>
                  <strong>Paddelteich</strong> · Naherholungsgebiet für eine
                  längere Runde
                </li>
                <li>
                  <strong>Villenkolonie Buchschlag</strong> · Spaziergang
                  vorbei an denkmalgeschützten Jugendstilvillen
                </li>
                <li>
                  <strong>50. Breitengrad</strong> · Markierung in der
                  Fahrgasse in Dreieichenhain
                </li>
                <li>
                  <strong>Schloss Philippseich und Hofgut Neuhof</strong> ·
                  historische Anlagen in Götzenhain
                </li>
                <li>
                  <strong>Evangelische Kirche in Offenthal</strong> ·
                  gotisches Bauwerk im alten Ortskern
                </li>
              </ul>
              <div className="actions">
                <a href="https://www.dreieich.de/freizeit-entdecken/sehenswertes-besichtigen/sehenswuerdigkeiten/">
                  Sehenswürdigkeiten der Stadt Dreieich
                </a>
                <a href="https://www.bikemap.net/de/l/2935220/">
                  Radrouten auf Bikemap
                </a>
                <a href="https://lastenrad.adfc-dreieich.de/">
                  Lastenräder beim ADFC Dreieich ausleihen
                </a>
              </div>
            </article>
            <article>
              <h3>Sport &amp; Freizeit</h3>
              <ul>
                <li>
                  <a href="https://www.golfclubneuhof.de">
                    Golfclub Gut Neuhof
                  </a>
                </li>
                <li>
                  <a href="https://www.sv-dreieichenhain.de/abteilungen/bahnengolf/anlage/">
                    Minigolf und Bahnengolf
                  </a>
                </li>
                <li>
                  <a href="https://schwimmbaeder-dreieich.de">
                    Schwimmbäder Dreieich
                  </a>
                </li>
              </ul>
            </article>
          </div>
          <a href="#anreise">Anreise &amp; Parken</a>
        </section>
        <section id="anreise" className="split">
          <div>
            <p className="eyebrow">Gästeinfos</p>
            <h2>Anreise &amp; Parken</h2>
            <address>
              Alte Bogengasse 25
              <br />
              63303 Dreieich
            </address>
          </div>
          <div>
            <p>
              <strong>
                Check-in 15:00–20:00 Uhr
                <br />
                Check-out bis 10:30 Uhr
              </strong>
            </p>
            <p>
              Zum Be- und Entladen könnt ihr direkt vor das Haus fahren. Die
              Alte Bogengasse ist schmal und liegt in der verkehrsberuhigten
              Altstadt. Bitte parkt nicht auf dem Parkplatz gegenüber. Etwa
              200 Meter vom Haus entfernt könnt ihr kostenlos und ohne
              Parkscheibe parken.
            </p>
            <div className="actions">
              <a href="https://www.google.com/maps?cid=4465664274922527778">
                Route zum Haus
              </a>
              <a
                className="button"
                href="https://goo.gl/maps/neb2FoHzmMYH4Pjb9"
              >
                Route zum Parkplatz
              </a>
              <a href="tel:+491713144784">Marc anrufen</a>
            </div>
            <div className="arrival-note" aria-labelledby="schluesseluebergabe">
              <h3 id="schluesseluebergabe">Persönliche Schlüsselübergabe</h3>
              <p>
                Beim Check-in bitten wir euch, vor Ort einen{" "}
                <strong>Meldeschein</strong> auszufüllen.
              </p>
              <p>
                Wir übergeben euch den Schlüssel persönlich. Schickt uns bitte{" "}
                <strong>
                  vor der Anreise eure voraussichtliche Ankunftszeit
                </strong>{" "}
                innerhalb der Check-in-Zeiten. So können wir die Übergabe planen
                und ihr müsst vor Ort nicht warten.
              </p>
              <p>
                Meldet euch bitte{" "}
                <strong>
                  etwa eine Stunde vor eurer tatsächlichen Ankunft
                </strong>{" "}
                noch einmal kurz. Wenn es unterwegs länger dauert, können wir
                uns so darauf einstellen. Am besten erreicht ihr Marc per
                WhatsApp oder Signal unter <strong>+49 171 3144784</strong>.
              </p>
              <div className="actions">
                <a className="button" href="https://wa.me/491713144784">
                  WhatsApp öffnen
                </a>
                <a href="https://signal.me/#p/+491713144784">Signal öffnen</a>
              </div>
            </div>
            <p style={{ marginTop: "1rem" }}>
              Bei Fragen oder besonderen Wünschen erreicht ihr Marc unter{" "}
              <a href="tel:+491713144784">+49 171 3144784</a>, auch per WhatsApp
              oder Signal.
            </p>
            <div className="actions">
              <a href="mailto:marc.w@sabocon.com">E-Mail schreiben</a>
            </div>
            <p className="taxi">
              <a href="#mobilitaet">Weitere Parkplätze, Bus, Bahn und mehr</a>
            </p>
          </div>
        </section>
        <section id="aufenthalt" aria-labelledby="aufenthalt-titel">
          <h2 id="aufenthalt-titel">Gut zu wissen für euren Aufenthalt</h2>
          <p>
            Im Haus gilt Rauchverbot. Bitte achtet von{" "}
            <strong>22 bis 7 Uhr</strong> auf die Nachtruhe. Den Kamin benutzt
            ihr bitte nur nach Absprache.
          </p>
          <details>
            <summary>Raumaufteilung und Ausstattung</summary>
            <p>
              Vom Eingang kommt ihr in den Flur mit der Treppe. Im Erdgeschoss
              liegen Wohn- und Kaminzimmer sowie Minikühlschrank, Wasserkocher,
              Tassen und Tee. Oben liegen Flur, Schlafzimmer und Bad. Dort
              findet ihr auch Handtücher, einen Föhn und die Stereoanlage.
            </p>
            <p>
              Im Wohnzimmer gibt es einen Schreibtisch. Geschirr und Besteck
              findet ihr im Schränkchen unter dem Fernseher. Im Kaminzimmer
              liegt Lesestoff bereit. Weitere Handtücher und Toilettenpapier
              findet ihr im Badezimmerschrank.
            </p>
            <p>
              Zum Lüften im Erdgeschoss lässt sich das Fenster im Treppenhaus
              öffnen. Die historische Badezimmertür schließt nicht vollständig.
              Für mehr Sichtschutz am Badfenster könnt ihr ein kleines Handtuch
              davorhängen.
            </p>
          </details>
          <details>
            <summary>WLAN, Geräte und Sicherheit</summary>
            <p>
              Fürs WLAN scannt ihr vor Ort den QR-Code mit der Kamera eures
              Smartphones und tippt auf „Verbinden“. Ein LAN-Anschluss ist auf
              Anfrage möglich. Für Minikühlschrank und Wasserkocher schaltet ihr
              die Steckdosenleiste im Regal ein. Der Fernseher läuft über den
              Fire TV Stick. Für die PlayStation wählt ihr HDMI 1.
              Kostenpflichtige Inhalte werden separat berechnet.
            </p>
            <p>
              Es gibt einen Kohlenmonoxidmelder. Feuerlöscher findet ihr im
              Treppenhaus im Erdgeschoss und im ersten Stock.
            </p>
          </details>
          <details>
            <summary>Vor der Abreise</summary>
            <p>
              Vereinbart die Schlüsselrückgabe rechtzeitig mit uns. Check-out
              ist bis 10:30 Uhr. Bitte schaltet die Steckdosenleiste unten und
              die Stereoanlage oben aus und schaut nach, ob ihr alles eingepackt
              habt.
            </p>
          </details>
          <details lang="en">
            <summary>Guest information in English</summary>
            <p>
              Please fill in a guest registration form when you check in. We’ll
              provide the form on arrival.
            </p>
            <p>
              Please keep noise down between 10 pm and 7 am. Smoking is
              prohibited indoors. Please ask us before using the fireplace.
            </p>
            <p>
              The living room and fireplace room are downstairs, along with the
              mini fridge, kettle, cups and tea. The bedroom and bathroom are
              upstairs. You’ll also find towels, a hairdryer and a stereo
              upstairs. Downstairs, only the stairwell window opens. The
              historic bathroom door does not close fully. You can hang a small
              towel over the bathroom window for privacy.
            </p>
            <p>
              There is a desk in the living room. Dishes and cutlery are in
              the cabinet under the TV, and there are books in the fireplace
              room. Spare towels and toilet paper are in the bathroom cabinet.
            </p>
            <p>
              We’ll share the Wi-Fi access details during your stay. A wired
              connection is available on request. Switch on the power strip on
              the shelf to use the fridge and kettle. The TV uses a Fire TV
              Stick. Select HDMI 1 for the PlayStation. Paid content is charged
              separately. There is a carbon monoxide detector, and fire
              extinguishers are in the stairwell on both floors.
            </p>
            <p>
              Please arrange key return with us in advance and check out by
              10:30 am. Before leaving, switch off the downstairs power strip
              and the upstairs stereo, and check that you have all your
              belongings.
            </p>
          </details>
        </section>
        <section
          className="tint"
          id="mobilitaet"
          aria-labelledby="mobilitaet-titel"
        >
          <h2 id="mobilitaet-titel">Parken &amp; unterwegs in Dreieich</h2>
          <nav aria-label="Anreise und Mobilität">
            <a href="#anfahrtsskizze">Anfahrtsskizze</a>
            <a href="#parkplaetze">Parkplätze</a>
            <a href="#bus-bahn">Bus &amp; Bahn</a>
            <a href="#hopper-taxi">Hopper &amp; Taxi</a>
            <a href="#flughafen">Flughafen</a>
            <a href="#stadion">Stadion</a>
            <a href="#ladestationen">E-Auto laden</a>
          </nav>
          <figure className="arrival-map" id="anfahrtsskizze">
            <a href="/bilder/anfahrt.jpg" download="Anfahrt-Hexenhaeuschen.jpg">
              <img
                src="/bilder/anfahrt.jpg"
                alt="Anfahrtsskizze für Dreieichenhain mit A3, A5, A661 und B3, den Abfahrten Dreieich und Langen sowie dem Flughafen Frankfurt."
                width="3508"
                height="2480"
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption>
              Anfahrt mit dem Auto. Die Skizze zeigt die Lage von Dreieichenhain
              und die Anschlüsse in der Region.{" "}
              <a
                href="/bilder/anfahrt.jpg"
                download="Anfahrt-Hexenhaeuschen.jpg"
              >
                Anfahrtsskizze in voller Größe herunterladen
              </a>
              .
            </figcaption>
          </figure>
          <div className="mobility-grid">
            <article id="parkplaetze">
              <h3>Kostenlos parken</h3>
              <p>
                Direkt am Haus gibt es keinen dauerhaften Stellplatz. Rund um
                die Altstadt könnt ihr hier kostenlos parken:
              </p>
              <ul>
                <li>
                  <a href="https://goo.gl/maps/3hFhJ6t7z5A2">
                    Altstadt / Kerbplatz
                  </a>{" "}
                  · vor dem Untertor, ca. 60 Stellplätze
                </li>
                <li>
                  <a href="https://goo.gl/maps/8fX2U4zZdCVvgRHt5">
                    Am Weiher / Bauamt
                  </a>{" "}
                  · gegenüber der Bushaltestelle, ca. 16 Stellplätze
                </li>
                <li>
                  <a href="https://goo.gl/maps/gLnVNNAdVXSTeASR8">
                    Solmische-Weiher-Straße
                  </a>{" "}
                  · ca. 26 Stellplätze
                </li>
                <li>
                  <a href="https://goo.gl/maps/2z1FbqgKvoAGXKzg6">
                    Sportgelände / TVD
                  </a>{" "}
                  · Koberstädter Straße, ca. 91 Stellplätze, rund 300 m bis zum
                  Obertor
                </li>
              </ul>
              <p>
                Bei Kurzzeitparkplätzen in der Altstadt achtet bitte auf die
                Beschilderung und legt bei Bedarf eine Parkscheibe aus.
              </p>
            </article>
            <article id="bus-bahn">
              <h3>Mit Bus &amp; Bahn</h3>
              <p>
                Vom Bahnhof Dreieich-Dreieichenhain (Dreieichbahn) sind es laut
                Wegskizze etwa neun Minuten zu Fuß zum Hexenhäuschen.
                Die Bushaltestellen „Burg Hayn“ und „Dreieichplatz“ liegen
                ebenfalls in der Nähe. Die Dreieichbahn{" "}
                <strong>RB&nbsp;61</strong> hält in Dreieich-Dreieichenhain. Sie
                verbindet den Ort mit Dreieich-Buchschlag und fährt je nach
                Verbindung weiter Richtung Neu-Isenburg und Frankfurt. In der
                anderen Richtung geht es über Rödermark-Ober-Roden nach Dieburg.
              </p>
              <p>
                Wenn ihr mit der S-Bahn anreist, sucht in der RMV-Auskunft nach
                einer Verbindung mit Umstieg in{" "}
                <strong>Dreieich-Buchschlag</strong> auf die RB&nbsp;61. Für die
                Anreise vom Flughafen gebt ihr am besten direkt{" "}
                <strong>Dreieich-Dreieichenhain Bahnhof</strong> als Ziel ein.
                Zwischen dem Flughafen und Dreieich-Buchschlag fährt unter
                anderem die Buslinie <strong>OF-64</strong>.
              </p>
              <div className="actions">
                <a href="https://www.rmv.de/c/de/fahrplan">
                  RMV-Fahrplanauskunft
                </a>
                <a href="https://www.google.com/maps/dir/?api=1&amp;origin=Bahnhof+Dreieich-Dreieichenhain&amp;destination=Alte+Bogengasse+25%2C+63303+Dreieich&amp;travelmode=walking">
                  Fußweg in Google Maps
                </a>
                <a href="https://www.rmv.de/c/fileadmin/lno/kvgof/Dokumente/Plaene/Umgebungsplaene/Dreieich-Dreieichenhain.pdf">
                  Lageplan des Bahnhofs (PDF)
                </a>
              </div>
              <details className="transit-maps">
                <summary>Liniennetzpläne für Dreieich und Frankfurt</summary>
                <ul>
                  <li>
                    <a href="https://www.rmv.de/c/de/fahrplan/linien-netze/liniennetzplaene">
                      RMV-Übersicht mit Schnellbahn-, Schienen- und lokalen
                      Netzplänen
                    </a>
                  </li>
                  <li>
                    <a href="https://www.rmv.de/c/de/fahrplan/linien-netze/liniennetzplaene?lno=frankfurt">
                      Liniennetz- und Gesamtlinienplan Frankfurt beim RMV
                    </a>
                  </li>
                </ul>
                <p>
                  Für Abfahrten, Umstiege und Baustellen prüft bitte vor der
                  Fahrt die RMV-Fahrplanauskunft.
                </p>
              </details>
              <figure className="arrival-map">
                <img
                  src="/bilder/fussweg-bahnhof.jpg"
                  width="1701"
                  height="1021"
                  loading="lazy"
                  decoding="async"
                  alt="Rot markierter Fußweg vom Bahnhof Dreieich-Dreieichenhain zum Hexenhäuschen in der Alten Bogengasse"
                />
                <figcaption>
                  Fußweg vom Bahnhof zur Alten Bogengasse 25, etwa neun Minuten.
                </figcaption>
              </figure>
            </article>
            <article id="hopper-taxi">
              <h3>Hopper &amp; Taxi</h3>
              <p>
                Den elektrischen kvgOF Hopper könnt ihr per App ohne festen
                Fahrplan bestellen. Einladungscode <strong>RMV855HAMW</strong>.
              </p>
              <div className="actions">
                <a href="https://apps.apple.com/de/app/kvgof-hopper/id1541999307">
                  Hopper-App fürs iPhone
                </a>
                <a href="https://www.kvgof.de/hopper">Infos zum Hopper</a>
              </div>
              <p className="taxi">
                Taxi Dreieich <a href="tel:+491737788955">0173 7788955</a>
              </p>
            </article>
            <article id="flughafen">
              <h3>Zum Flughafen Frankfurt</h3>
              <p>
                Mit dem Auto oder mit Bus und Bahn. Je nach Tageszeit kann der
                Hopper für einen Teil der Strecke praktisch sein.
              </p>
              <div className="actions">
                <a href="https://www.google.de/maps/dir/49.9908608,8.7195648/Flughafen+Frankfurt,+60547+Frankfurt+am+Main">
                  Autoroute zum Flughafen
                </a>
                <a href="https://www.rmv.de/c/de/fahrplan">
                  Verbindung mit dem RMV finden
                </a>
              </div>
            </article>
            <article id="stadion">
              <h3>Zum Deutsche Bank Park</h3>
              <p>
                Für Eintracht-Heimspiele und andere Stadionveranstaltungen
                empfehlen wir Bus und Bahn. Bei vielen Veranstaltungen ist die
                RMV-Fahrt im Ticket enthalten. Prüft die Gültigkeit auf eurem
                Ticket.
              </p>
              <a href="https://stadion.eintracht.de/serviceinfos/anfahrt-und-parken/">
                Anfahrt und Parken am Stadion
              </a>
            </article>
            <article id="ladestationen">
              <h3>E-Auto laden</h3>
              <ul>
                <li>
                  Solmische-Weiher-Straße 28 · Parkplatz an der Alten Schule
                </li>
                <li>Bahnstraße 37 · Bahnhof Dreieich-Dreieichenhain</li>
                <li>Koberstädter Straße · im Bereich des Sportgeländes</li>
              </ul>
              <a href="https://www.dreieich.de/zukunft-leben/verkehr-mobilitaet/e-mobilitaet/">
                Aktuelle Ladeinfrastruktur der Stadt Dreieich
              </a>
            </article>
          </div>
        </section>
        <section className="tint" id="neues">
          <h2>Neues vom Hexenhäuschen</h2>
          <p>
            Fotos vom Haus und aus der Umgebung findet ihr auf Instagram und
            Facebook.
          </p>
          <div className="cards" aria-label="Motive aus dem Hexenhäuschen">
            <img
              className="post-motif"
              src="/bilder/hausmotiv.jpg"
              width="750"
              height="1000"
              alt="Hexenhäuschen mit blauen Fensterläden hinter grünen Zweigen"
              loading="lazy"
              decoding="async"
            />
            <img
              className="post-motif"
              src="/bilder/wohnmotiv.jpg"
              width="750"
              height="1000"
              alt="Wohnzimmer mit Sofa, rotem Sitzsack und Lichterkette"
              loading="lazy"
              decoding="async"
            />
            <img
              className="post-motif"
              src="/bilder/schlafmotiv.jpg"
              width="750"
              height="1000"
              alt="Schlafzimmer mit Doppelbett und Dreieichenhain-Fotos an der Wand"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="actions">
            <a href="https://www.instagram.com/hexenhaeuschen_dreieich/">
              Instagram
            </a>
            <a href="https://www.facebook.com/hexenhaeuschen.dreieichenhain">
              Facebook
            </a>
          </div>
        </section>
        <section className="booking booking-with-motif" id="buchen">
          <img
            className="post-motif"
            src="/bilder/mietmotiv.jpg"
            width="900"
            height="659"
            alt="Hexenhäuschen hinter roten Blüten mit dem Schriftzug Miet mich!"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2>Wann möchtet ihr kommen?</h2>
            <div className="actions">
              <a
                className="button"
                href="https://airbnb.com/h/hexenhaeuschendreieich"
              >
                Auf Airbnb buchen
              </a>
              <a href="https://www.booking.com/hotel/de/hexenhauschen-dreieichenhain.de.html">
                Bei Booking.com ansehen
              </a>
              <a href="mailto:marc.w@sabocon.com?subject=Anfrage%20Hexenh%C3%A4uschen%20Dreieich">
                Direkt per E-Mail anfragen
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <strong>Hexenhäuschen Dreieich</strong>
        <a href="#anreise">Alte Bogengasse 25 · 63303 Dreieich</a>
        <a href="https://www.google.com/maps?cid=4465664274922527778">
          Google Maps
        </a>
        <a href="https://www.instagram.com/hexenhaeuschen_dreieich/">
          Instagram
        </a>
        <a href="https://www.facebook.com/hexenhaeuschen.dreieichenhain">
          Facebook
        </a>
        <a href="mailto:marc.w@sabocon.com">Kontakt</a>
        <Link href="/impressum">Impressum</Link>
      </footer>
    </>
  );
}
