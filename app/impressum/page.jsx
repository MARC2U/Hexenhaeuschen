import Link from "next/link";

export const metadata = { title: "Impressum | Hexenhäuschen Dreieichenhain" };

export default function Impressum() {
  return (
    <main>
      <section aria-labelledby="impressum-titel">
        <p>
          <Link href="/">Zurück zum Hexenhäuschen</Link>
        </p>
        <h1 id="impressum-titel">Impressum</h1>
        <address>
          SABOCON GmbH
          <br />
          Alte Bogengasse 25
          <br />
          63303 Dreieich
        </address>
        <p>Vertreten durch Marc Werner.</p>
        <p>
          Telefon <a href="tel:+496103984937">+49 6103 9849-37</a>
          <br />
          E-Mail <a href="mailto:contact@sabocon.com">contact@sabocon.com</a>
        </p>
        <p>
          Handelsregister Amtsgericht Offenbach am Main, HRB 34388
          <br />
          Umsatzsteuer-Identifikationsnummer DE204691339
        </p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Die SABOCON GmbH ist weder bereit noch verpflichtet, an einem
          Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen.
        </p>
      </section>
    </main>
  );
}
