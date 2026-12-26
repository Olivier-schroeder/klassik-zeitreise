// Settings for Klassik-Zeitreise. This is the only file you need to edit.
window.KZ_CONFIG = {
  // Client ID of your app at https://developer.spotify.com/dashboard (not secret; safe to publish).
  SPOTIFY_CLIENT_ID: "2e69b5f3b53c4e5181ef019d96b36906",

  // Public address of the game, printed into the QR codes, e.g.
  // "https://<your-github-name>.github.io/klassik-zeitreise/"
  // Empty = the address the page is currently opened at (fine for local testing).
  BASE_URL: "https://olivier-schroeder.github.io/klassik-zeitreise/",

  // Shared Spotify playlist for favourite pieces (heart button while a piece is playing).
  // Only the plain playlist ID, e.g. "37i9dQZF1DX...": this file is public, so never paste an
  // invitation link here (it contains a secret "pt=" part). Empty = no heart button.
  FAVORITES_PLAYLIST: "5w7g8SXyN9fjwtki4Q34lV",

  GAME_NAME: "Klassik-Zeitreise",
};
