# xVIPHook

Website and documentation for the xVIPHook. The guide covers creating custom hooks, sharing configs through a provider, and publishing updates.

- [Website and guide](https://xviphook.github.io/)
- [Official provider catalogue](https://xviphook.github.io/provider.json)
- [Android releases](https://github.com/NKR00711/xVIPHook/releases)

## Local preview

Run `python3 -m http.server 8080` from the repository root and open <http://localhost:8080>.

## Deployment

GitHub Pages serves the static files from the root of the `main` branch. Select **Deploy from a branch**, **main**, and **/(root)** in the repository’s **Settings → Pages**.

## Submit a provider

To appear in the website’s provider directory, fork this repository and append an entry to the array in [provider-list.json](provider-list.json). Keep existing entries and use your own public HTTPS URLs.

```json
{
  "name": "Example Hooks",
  "iconUrl": "https://example.com/icon.png",
  "providerUrl": "https://example.com/provider.json"
}
```

The icon is optional. The directory uses the first letter of the provider name as a fallback. Host your catalogue with the same structure as [the example catalogue](examples/provider.json). Include each config’s name, description and supported apps in its catalogue entry. Enable cross-origin reads for the website on your catalogue host, for example with the response header `Access-Control-Allow-Origin: https://xviphook.github.io`.

Commit your edit to your fork, then open a pull request against this repository’s main branch. Once a maintainer merges it and GitHub Pages deploys, your provider appears in the directory. Visitors can expand it to read your current catalogue. You can update configs at the same catalogue URL without submitting another pull request.

## License

The website’s HTML markup, CSS, and JavaScript are available under the [MIT License](LICENSE). The license file lists the materials outside its scope, including xVIPHook branding, screenshots, documentation, and hook configs. You may copy and adapt the fictional JSON examples in this guide to create and share your own configs and provider catalogues.

Providers retain their own licensing terms. By submitting a listing, you give the website permission to display the submitted provider name, icon, catalogue link, and public catalogue details in the directory.
