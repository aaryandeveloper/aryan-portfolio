# Aryan Bhatt — Senior Software Engineer

[Portfolio](https://aaryandeveloper.github.io/aryan-portfolio/) · [GitHub](https://github.com/aaryandeveloper) · [LinkedIn](https://linkedin.com/in/aryan-bhatt)

![Aryan Bhatt](public/og-image.png)

## Preview and build

Use Node 24 and npm. From the folder containing package.json run the following.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. For production checks run `npm run lint`, then `npm run build`, then `npm run preview`. Serve over HTTP so browser modules work. Only the build needs Node. GitHub Pages serves static files.

## Publish and roll back

1. Save a copy or tag the current repository commit. For the source workflow, put the source folder contents at the repository root, including .github and the lockfile. Keep the supplied deployment address unless the site moves.
2. In repository Settings → Pages select GitHub Actions. The workflow runs on main and master pushes or by manual dispatch. It installs the locked packages, builds and publishes dist. Check the Pages job and open its URL.
3. Alternatively, extract the static ZIP directly into the publishing branch root. Select Deploy from a branch and that branch's root in Pages settings. Use one publishing method at a time. Preserve .nojekyll. Do not upload the ZIP itself as a page.
4. Check navigation, favicon, metadata and contact activation on the published URL. Relative asset paths work at the domain root and under a repository. If moving, replace the original absolute URL in index.html, public/404.html, public/sitemap.xml and public/robots.txt before rebuilding. Only a domain-root robots.txt governs crawling. For project hosting submit the sitemap URL directly to your search console. No CNAME was supplied.
5. To roll back, revert the deployment commit and run the workflow on the restored branch, or restore the previous static files in the publishing branch. The original download can also restore the source tree. Remove only files introduced by the redesign when restoring from that archive.

## Contact activation required

The old form opened a local mail client. The new form posts to [FormSubmit](https://formsubmit.co/) using aryanbhatt5300@gmail.com. This requires no private credentials. The email and phone links work independently.

After publishing, personally submit a short non-sensitive activation message through the public form. Check the recipient inbox and spam folder and click **Activate Form** in the FormSubmit email. If the AJAX request cannot start activation, disable JavaScript temporarily and submit via the native form. Re-enable it, send a second unique message and verify receipt, all four fields and the reply address. Do this before inviting enquiries. A provider acceptance response cannot verify inbox delivery.

The service receives the name, email, subject and message. Review its privacy and spam policies before publishing. The hidden _honey field traps simple bots. Provider-side filtering and availability are external. JavaScript derives the AJAX endpoint from the form action. Failed, ambiguous and timed-out requests retain input. After a timeout delivery may be uncertain. Use direct email if needed. Changing the recipient requires updating the form action, contact links and schema and activating the new address.

## Maintenance

- **index.html** contains the navigation, personal details, section content, social links, form and SEO graph. Edit the hero, About, statistics, timeline and metadata together. Keep unique section IDs. Update header links if IDs change.
- **Projects** live in #projects. Duplicate a project-card article, change its number, category, title, description, tags, illustration paths, visit URL and accessible label. Add demo or repository anchors only for verified destinations. Use rel="noopener noreferrer" for new tabs.
- **Résumé** was absent. To add one, put an approved PDF in public/resume.pdf and add `<a class="btn outline" href="./resume.pdf" download>Download résumé</a>` to .actions. Replace that file to update it.
- **Social profiles** occur in .socials, #contact, the footer and Person.sameAs. Update all relevant occurrences.
- **src/css/main.css** defines the palette at :root, dark overrides, spacing and breakpoints. The near-black surface mixes charcoal with black. The hero description mixes body grey with white. Red shadows use transparency. Illustration shading uses neutral and red tonal variations. Check contrast in both themes after edits.
- **src/js/main.js** handles navigation, scroll progress, motion, local theme preference and [AJAX submission](https://formsubmit.co/ajax-documentation). Essential content, disclosures and native submission work without scripting.
- **public/** holds local Latin Poppins files and license, Lucide license, responsive WebP artwork, icon, social preview, sitemap, crawler instructions and fallback page. GitHub mark from Simple Icons. Brand marks belong to their owners. Update both social image formats when rebranding.
- **docs/** preserves the previous design for comparison. See LICENSE for the original MIT terms.
