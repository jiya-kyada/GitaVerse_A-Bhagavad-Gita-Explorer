function AboutGita() {
  return (
    <>
      <div
        className="gita-hero"
        style={{ backgroundImage: 'url("/images/quotes-bg.webp")', minHeight: 260 }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">About Bhagavad Gita</h1>
        </div>
      </div>

      <div className="gita-container-narrow my-5">
        <p className="gita-prose">
          Bhagavad Gita, also known as the Gita &mdash; &ldquo;The Song of The Lord&rdquo; &mdash; is a practical guide to one&apos;s life that guides one to re-organise their life, achieve inner peace and approach the Supreme Lord (the Ultimate Reality). It is a 700-verse text in Sanskrit which comprises chapters 23 through 40 in the Bhishma-Parva section of the Mahabharata.
        </p>
        <p className="gita-prose">
          The Bhagavad Gita is a dialogue between Arjuna, a supernaturally gifted warrior, and his guide and charioteer Lord Krishna on the battlefield of Kurukshetra. As both armies stand ready for battle, the mighty warrior Arjuna, on observing the warriors on both sides, becomes overwhelmed with grief and compassion due to the fear of losing his relatives and friends and the consequent sins attributed to killing his own kin. So he surrenders to Lord Krishna, seeking a solution. Thus follows the wisdom of the Bhagavad Gita. Over 18 chapters, the Gita packs an intense analysis of life, emotions and ambitions, discussion of various types of yoga &mdash; including Jnana, Bhakti, Karma and Raja &mdash; the difference between the Self and the material body, as well as the revelation of the ultimate purpose of life.
        </p>
      </div>
      <hr className="mt-5" />
    </>
  );
}

export default AboutGita;
