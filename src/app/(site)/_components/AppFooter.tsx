export default function AppFooter() {
  return (
    <footer className="footer">
      <section className="footer-main">
        <div className="footer-brand">
          <p className="footer-title">diag image</p>
          <p className="footer-text">
            Purpose-built diagnostics guidance for clinicians across the United States. Stay informed, stay compliant,
            and accelerate your image-based decisions.
          </p>
        </div>
        <div className="footer-links">
          <p className="footer-heading">Friend Links</p>
          <div className="friend-links">
            <a className="friend-link" href="https://billybobgames.org/" target="_blank" rel="noopener">
              <img
                src="https://r2bucket.billybobgames.org/logo/amazon-game-development.svg"
                alt="Billy Bob Games"
              />
            </a>
            <a className="friend-link" href="https://silksong.uk/" target="_blank" rel="noopener">
              <img src="https://r2boot.silksong.uk/silksong/silksong3.ico" alt="Silksong" />
            </a>
          </div>
        </div>
      </section>
      <p className="footer-meta">© {new Date().getFullYear()} diag image. All rights reserved.</p>
    </footer>
  );
}
