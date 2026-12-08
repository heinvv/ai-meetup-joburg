/**
 * <lazy-embed data-src="…" data-title="…"><a href="…">…</a></lazy-embed>
 * Shows a plain link until clicked, then swaps in the iframe, so third-party
 * players (YouTube, Google Drive, Gamma) load nothing until a visitor asks.
 */
class LazyEmbed extends HTMLElement {
  connectedCallback() {
    this.querySelector('a')?.addEventListener('click', (e) => {
      e.preventDefault();
      const iframe = document.createElement('iframe');
      iframe.src = this.dataset.src ?? '';
      iframe.title = this.dataset.title ?? '';
      iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      this.replaceChildren(iframe);
    });
  }
}

if (!customElements.get('lazy-embed')) customElements.define('lazy-embed', LazyEmbed);
