import { Link } from 'react-router-dom';

const SocialIcon = ({ to, label, path }) => (
    <Link to={to} className="gita-footer__social" aria-label={label} title={label}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
            <path d={path} />
        </svg>
    </Link>
);

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="gita-footer mt-5 pt-5">
            <div className="gita-container">
                <div className="gita-footer__grid">
                    <div className="gita-footer__brand-col">
                        <Link to="/" className="gita-navbar__brand" style={{ color: 'inherit' }}>
                            <span className="gita-navbar__brand-mark">&#3435;</span>
                            Bhagavad Gita
                        </Link>
                        <p className="text-secondary mt-2 mb-3">Ancient wisdom for modern life</p>
                        <div className="d-flex gap-3">
                            <SocialIcon
                                to="/contact"
                                label="Community on Facebook"
                                path="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"
                            />
                            <SocialIcon
                                to="/contact"
                                label="Updates on X"
                                path="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"
                            />
                            <SocialIcon
                                to="/api"
                                label="API & Developer Info"
                                path="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
                            />
                        </div>
                    </div>

                    <div className="gita-footer__col">
                        <h6 className="gita-footer__heading">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><Link className="gita-footer__link" to="/GitaAi">Gita AI</Link></li>
                            <li><Link className="gita-footer__link" to="/Quotes">Quotes</Link></li>
                            <li><Link className="gita-footer__link" to="/Donate">Donate</Link></li>
                            <li><Link className="gita-footer__link" to="/app">Mobile App</Link></li>
                        </ul>
                    </div>

                    <div className="gita-footer__col">
                        <h6 className="gita-footer__heading">Resources</h6>
                        <ul className="list-unstyled">
                            <li><Link className="gita-footer__link" to="/AboutGita">About Gita</Link></li>
                            <li><Link className="gita-footer__link" to="/acknowledgements">Acknowledgements</Link></li>
                            <li><Link className="gita-footer__link" to="/api">API</Link></li>
                        </ul>
                    </div>

                    <div className="gita-footer__col">
                        <h6 className="gita-footer__heading">Legal &amp; Contact</h6>
                        <ul className="list-unstyled">
                            <li><Link className="gita-footer__link" to="/privacy">Privacy</Link></li>
                            <li><Link className="gita-footer__link" to="/terms">Terms</Link></li>
                            <li><Link className="gita-footer__link" to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>

                <hr className="mt-4" />

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 pb-4 text-center text-sm-start">
                    <div className="text-secondary">
                        &copy; {year} Copyright: <Link to="/acknowledgements" className="text-decoration-none"><b style={{ color: 'var(--gita-primary)' }}>Ved Vyas Foundation.</b></Link> All rights reserved.
                    </div>
                    <div className="d-flex gap-2">
                        <Link to="/app" className="gita-footer__store-badge">
                            Google Play
                        </Link>
                        <Link to="/app" className="gita-footer__store-badge">
                            App Store
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
