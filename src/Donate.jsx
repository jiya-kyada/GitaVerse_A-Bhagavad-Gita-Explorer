export default function Donate() {
  return (
    <>
      <div
        className="gita-hero"
        style={{
          backgroundImage: 'url(/images/MB0009_Entering-Dwaraka_WebHR-1.jpg)',
          backgroundPositionY: '-40px',
          minHeight: 260,
        }}
      >
        <div className="gita-hero-content">
          <h1 className="gita-hero-title">Donate</h1>
        </div>
      </div>

      <div className="gita-container-narrow my-5 text-center">
        <h2 className="fw-bold">Support the Digital Revival of Ancient Wisdom</h2>
        <p className="gita-prose mt-4">
          Your generous support enables the Ved Vyas Foundation to offer a suite of spiritual resources entirely free of charge and devoid of distractions. By donating, you help us maintain and expand our offerings, such as the ad-free Bhagavad Gita website, mobile apps and GitaGPT AI chatbot, ensuring that the essence of Sanatana Dharma reaches the hands and hearts of seekers around the world without any barriers.
        </p>
        <p className="gita-prose">
          Our dedication is to the digitization and modern presentation of the Ramayan, Mahabharat, Vedas, Puranas, and other precious Indian scriptures. With your contribution, we continue to create and innovate — providing state-of-the-art applications for state-of-the-art spirituality, accessible to all, anytime and anywhere.
        </p>

        <div
          className="mt-4 p-4 gita-donate-card"
          style={{
            margin: '32px auto 0',
            maxWidth: 420,
            borderRadius: 'var(--gita-radius)',
            boxShadow: 'var(--gita-shadow)',
          }}
        >
          <img
            src="/images/Screenshot (1264).png"
            alt="QR code for donation"
            className="img-fluid rounded-3"
            style={{ maxWidth: '260px' }}
          />
          <h5 className="mt-3">Scan the QR code with any UPI app to make your donation.</h5>
          <h5>UPI ID: <b style={{ color: 'var(--gita-orange)' }}>vedvyasfoundation@icici</b></h5>
        </div>
      </div>

      <hr className="mt-5" />
    </>
  );
}
