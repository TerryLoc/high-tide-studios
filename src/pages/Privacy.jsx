import { FadeIn, FadeInUp } from '../components/AnimatedSection';
import SEO from '../components/SEO';
import { siteConfig } from '../config/site';

const updatedDate = '30 December 2026';

const sections = [
  ['controller', 'Who is responsible'],
  ['information', 'Information we collect'],
  ['use', 'How and why we use it'],
  ['cookies', 'Cookies and similar storage'],
  ['sharing', 'Who receives information'],
  ['transfers', 'International transfers'],
  ['retention', 'How long we keep information'],
  ['rights', 'Your privacy rights'],
  ['security', 'Security'],
  ['children', 'Children and automated decisions'],
  ['changes', 'Changes to this notice'],
  ['contact', 'Contact us'],
];

export default function Privacy() {
  const { name, contact, url } = siteConfig;

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event('hts:open-cookie-preferences'));
  };

  return (
    <>
      <SEO page="privacy" />

      <section className="ht-privacy-hero">
        <div className="container">
          <FadeInUp>
            <p className="ht-eyebrow">Your information, handled with care</p>
            <h1 className="ht-privacy-title">Privacy &amp; Cookie Policy</h1>
            <p className="ht-privacy-lead">
              A clear explanation of the information used when you visit
              High Tide Studios, contact us or request a booking.
            </p>
            <p className="ht-privacy-updated">
              Last updated: <time dateTime="2026-12-30">{updatedDate}</time>
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="ht-privacy-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-xl-10">
              <FadeIn>
                <div className="ht-privacy-layout">
                  <nav className="ht-privacy-nav" aria-label="On this page">
                    <h2>On this page</h2>
                    <ol>
                      {sections.map(([id, label]) => (
                        <li key={id}>
                          <a href={`#${id}`}>{label}</a>
                        </li>
                      ))}
                    </ol>
                    <button
                      type="button"
                      className="ht-privacy-settings"
                      onClick={openCookiePreferences}>
                      <i className="bi bi-sliders" aria-hidden="true" />
                      Cookie settings
                    </button>
                  </nav>

                  <article className="ht-privacy-card">
                    <p className="ht-privacy-intro">
                      This notice describes how {name} (&quot;we&quot;, &quot;us&quot;
                      or &quot;our&quot;) handles personal information in
                      connection with <a href={url}>{url}</a>. It covers our
                      website forms, browser storage, embedded media and
                      marketing technology. It does not replace the privacy
                      notices of third-party services you choose to use.
                    </p>

                    <section id="controller">
                      <h2>1. Who is responsible</h2>
                      <p>
                        The data controller for information collected through
                        this website is {name}. You can contact us using the
                        details in <a href="#contact">Section 12</a>.
                      </p>
                    </section>

                    <section id="information">
                      <h2>2. Information we collect</h2>
                      <h3>Information you provide</h3>
                      <ul>
                        <li>
                          <strong>Contact enquiries:</strong> your name, email
                          address, message, and any optional phone number or
                          service interest you provide.
                        </li>
                        <li>
                          <strong>Booking requests:</strong> your name, email,
                          phone number, selected package and preferred dates,
                          plus any optional company name or notes. The form
                          also records your acknowledgement of the deposit
                          terms.
                        </li>
                        <li>
                          <strong>Enquiries through Meta ads:</strong> if you
                          submit an enquiry using a form on a Facebook or
                          Instagram ad, Meta collects the information shown in
                          that form and may share your submitted details with
                          us so we can respond. The fields depend on the form
                          you complete.
                        </li>
                        <li>
                          <strong>Follow-up:</strong> information you include
                          in later correspondence with us.
                        </li>
                      </ul>

                      <h3>Information handled when you use the site</h3>
                      <ul>
                        <li>
                          Our hosting provider may process technical request
                          information such as IP address, browser and device
                          details, requested pages and access times for
                          delivery, security and troubleshooting.
                        </li>
                        <li>
                          Your cookie choice is stored in your browser&apos;s
                          local storage. The preference records whether you
                          allowed embedded media and marketing, and expires
                          after 12 months.
                        </li>
                        <li>
                          The Meta Pixel is separate from Meta ad lead forms.
                          If you consent to marketing on this website, the
                          Pixel may send Meta page-view and browser/device
                          information, including the page visited and
                          technical identifiers.
                        </li>
                        <li>
                          Google reCAPTCHA processes technical information,
                          including IP address and browser or device
                          information, to protect our contact and booking
                          forms from automated abuse.
                        </li>
                      </ul>
                    </section>

                    <section id="use">
                      <h2>3. How and why we use it</h2>
                      <div className="ht-privacy-table-wrap">
                        <table className="ht-privacy-table">
                          <thead>
                            <tr>
                              <th scope="col">Purpose</th>
                              <th scope="col">Information</th>
                              <th scope="col">Legal basis</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>Reply to enquiries and prepare bookings</td>
                              <td>
                                Contact and booking form details, including
                                details submitted through Meta ad lead forms
                              </td>
                              <td>
                                Steps requested by you before entering a
                                contract; contract performance where applicable
                              </td>
                            </tr>
                            <tr>
                              <td>Operate, secure and troubleshoot the site</td>
                              <td>Technical request and security information, including reCAPTCHA data</td>
                              <td>Legitimate interests in a secure service</td>
                            </tr>
                            <tr>
                              <td>Remember and apply your privacy choices</td>
                              <td>Cookie preference stored in your browser</td>
                              <td>
                                Necessary to respect and record your choices
                              </td>
                            </tr>
                            <tr>
                              <td>Measure advertising performance</td>
                              <td>Meta Pixel events and technical identifiers</td>
                              <td>Your consent, which you can withdraw</td>
                            </tr>
                            <tr>
                              <td>Meet legal and accounting obligations</td>
                              <td>Relevant booking and transaction records</td>
                              <td>Compliance with a legal obligation</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p>
                        You can withdraw consent at any time through{' '}
                        <button
                          type="button"
                          className="ht-privacy-inline-button"
                          onClick={openCookiePreferences}>
                          Cookie settings
                        </button>
                        . Withdrawal does not affect processing that took place
                        before you changed your choice.
                      </p>
                    </section>

                    <section id="cookies">
                      <h2>4. Cookies and similar storage</h2>
                      <p>
                        We use browser storage to remember your choices.
                        Optional services are kept off until you opt in to
                        their category. You can choose categories separately
                        and change your choice later using the Cookie settings
                        link in the footer.
                      </p>
                      <div className="ht-privacy-table-wrap">
                        <table className="ht-privacy-table">
                          <thead>
                            <tr>
                              <th scope="col">Category</th>
                              <th scope="col">What it does</th>
                              <th scope="col">When it runs</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>Essential storage</td>
                              <td>
                                Saves the consent choice in local storage for
                                up to 12 months.
                              </td>
                              <td>Always, to remember your choice</td>
                            </tr>
                            <tr>
                              <td>Form security</td>
                              <td>
                                Google reCAPTCHA may use cookies and similar
                                technologies to detect automated abuse.
                              </td>
                              <td>When you open a contact or booking form</td>
                            </tr>
                            <tr>
                              <td>Embedded media</td>
                              <td>
                                Enables YouTube video embeds and the Google Maps
                                frame. Those providers may use their own cookies
                                or similar technologies.
                              </td>
                              <td>
                                After you allow media and then choose to play a
                                video or load the map
                              </td>
                            </tr>
                            <tr>
                              <td>Marketing</td>
                              <td>
                                Enables the Meta Pixel to measure visits and
                                advertising performance on Facebook and
                                Instagram.
                              </td>
                              <td>Only after you allow marketing</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p>
                        YouTube uses a privacy-enhanced embed domain, but
                        loading a video still connects your browser to Google.
                        These providers may receive technical information such
                        as your IP address. You can also manage cookies in your
                        browser; blocking essential storage may prevent the
                        site from remembering your choice.
                      </p>
                    </section>

                    <section id="sharing">
                      <h2>5. Who receives information</h2>
                      <p>
                        We share information only as needed to operate the site
                        and respond to you. Depending on the feature you use,
                        providers may include:
                      </p>
                      <ul>
                        <li>
                          <strong>Netlify:</strong> website hosting and
                          technical delivery logs.
                        </li>
                        <li>
                          <strong>EmailJS:</strong> transmission of contact and
                          booking form submissions made on this website to our
                          email service. See the{' '}
                          <a
                            href="https://www.emailjs.com/legal/privacy-policy/"
                            target="_blank"
                            rel="noopener noreferrer">
                            EmailJS privacy policy
                          </a>
                          .
                        </li>
                        <li>
                          <strong>Google:</strong> reCAPTCHA for form security,
                          and Google Maps and YouTube when you allow and
                          request embedded media. See{' '}
                          <a
                            href="https://policies.google.com/privacy"
                            target="_blank"
                            rel="noopener noreferrer">
                            Google&apos;s privacy policy
                          </a>
                          .
                        </li>
                        <li>
                          <strong>Meta:</strong> when you respond to one of our
                          Facebook or Instagram ads using a Meta lead form,
                          Meta collects the form information and may provide
                          your submitted enquiry details to us. Meta also
                          operates the separate Meta Pixel on this website,
                          which is enabled only if you allow marketing. See{' '}
                          <a
                            href="https://www.facebook.com/privacy/policy/"
                            target="_blank"
                            rel="noopener noreferrer">
                            Meta&apos;s privacy policy
                          </a>
                          .
                        </li>
                      </ul>
                      <p>
                        We do not sell your contact or booking details. When
                        you follow an external link, that destination handles
                        your information under its own terms.
                      </p>
                    </section>

                    <section id="transfers">
                      <h2>6. International transfers</h2>
                      <p>
                        Some service providers may process information outside
                        the European Economic Area. Where this applies, the
                        transfer must use a safeguard permitted by applicable
                        data protection law. Contact us if you would like
                        information about the safeguards for a particular
                        provider.
                      </p>
                    </section>

                    <section id="retention">
                      <h2>7. How long we keep information</h2>
                      <p>
                        We keep enquiry information while we handle the request
                        and for a reasonable period afterwards in case we need
                        to follow up. Booking, accounting and other business
                        records may be kept for the period required by law or
                        needed to establish or defend legal claims. Technical
                        logs and provider-held data are retained under the
                        relevant hosting or service-provider settings and
                        policies. We review information and delete or
                        anonymise it when it is no longer needed.
                      </p>
                    </section>

                    <section id="rights">
                      <h2>8. Your privacy rights</h2>
                      <p>
                        Depending on the circumstances, you may ask us to
                        access, correct, erase or restrict your personal data;
                        receive certain data in a portable format; or object to
                        processing based on legitimate interests. Where we
                        rely on consent, you can withdraw it at any time.
                      </p>
                      <p>
                        Contact us using the details below to make a request.
                        You also have the right to complain to the Irish Data
                        Protection Commission at{' '}
                        <a
                          href="https://www.dataprotection.ie/"
                          target="_blank"
                          rel="noopener noreferrer">
                          dataprotection.ie
                        </a>
                        . We would appreciate the chance to address your
                        concern first.
                      </p>
                    </section>

                    <section id="security">
                      <h2>9. Security</h2>
                      <p>
                        We use reasonable technical and organisational
                        safeguards to protect information. Online transmission
                        and storage cannot be guaranteed to be completely
                        secure. If you believe information you sent us has
                        been compromised, please contact us promptly.
                      </p>
                    </section>

                    <section id="children">
                      <h2>10. Children and automated decisions</h2>
                      <p>
                        This website is intended for people enquiring about
                        studio services and is not directed at children. We do
                        not knowingly seek personal information from children.
                        We do not make decisions about you using solely
                        automated processing that produce legal or similarly
                        significant effects.
                      </p>
                    </section>

                    <section id="changes">
                      <h2>11. Changes to this notice</h2>
                      <p>
                        We may update this notice when our services or
                        information practices change. The latest version and
                        its review date will be published on this page.
                      </p>
                    </section>

                    <section id="contact">
                      <h2>12. Contact us</h2>
                      <p>
                        For privacy questions or requests, contact High Tide
                        Studios:
                      </p>
                      <address className="ht-privacy-contact">
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        <a href={`tel:${contact.phoneRaw}`}>{contact.phone}</a>
                        <span>{contact.address}</span>
                        <span>{contact.location}, Ireland</span>
                      </address>
                    </section>
                  </article>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
