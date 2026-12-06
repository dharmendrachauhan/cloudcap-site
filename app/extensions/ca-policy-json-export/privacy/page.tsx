import type { Metadata } from "next";
import { LegalShell, Section, mail } from "../../../_components/LegalShell";

export const metadata: Metadata = {
  title: "CA Policy JSON Export – Privacy Policy | CloudCap Technologies",
  description:
    "Privacy policy for the CA Policy JSON Export browser extension for Microsoft Entra Conditional Access.",
};

const code = "rounded bg-slate-900 px-1.5 py-0.5 font-mono text-sm text-slate-300";

export default function CaPolicyJsonExportPrivacy() {
  return (
    <LegalShell tag="privacy --extension ca-policy-json-export" title="CA Policy JSON Export – Privacy Policy" updated="December 6, 2026">
      <div className="space-y-10 text-slate-400">
        <Section>
          <p className="leading-7">
            CA Policy JSON Export (the &quot;Extension&quot;) is a browser extension published by CloudCap
            Technologies. It lets Microsoft Entra administrators copy or download their own Conditional Access
            policies as JSON. This policy explains what the Extension accesses and what it does with it.
          </p>
        </Section>

        <Section title="1. What the Extension accesses">
          <p className="leading-7">
            While you use the Microsoft Entra admin center (entra.microsoft.com) or the Azure portal, the Extension
            reads the Microsoft Graph access token that the portal already sends with its own requests. It uses that
            token for one purpose only: to read Conditional Access policies from Microsoft Graph
            (graph.microsoft.com) when you click Copy, Download, or Download all.
          </p>
        </Section>

        <Section title="2. Where your data goes">
          <p className="leading-7">
            Nowhere except Microsoft Graph and your own device. Policy JSON is placed on your clipboard or saved as a
            file you download. The Extension has no servers and uses no analytics, telemetry, advertising, or
            third-party services. CloudCap Technologies never receives your tokens, policies, or any other data
            from the Extension.
          </p>
        </Section>

        <Section title="3. Storage">
          <p className="leading-7">
            The token is held only in the browser&apos;s in-memory session storage (<span className={code}>chrome.storage.session</span>).
            It is never written to disk, cannot be read by web pages, and is cleared when the browser closes or the
            token expires (about one hour).
          </p>
        </Section>

        <Section title="4. Sharing and sale of data">
          <p className="leading-7">
            No data is sold, transferred, or shared with anyone. Data is not used for any purpose unrelated to the
            Extension&apos;s single function, and is not used to determine creditworthiness or for lending.
          </p>
        </Section>

        <Section title="5. Source code">
          <p className="leading-7">
            The Extension is open source:{" "}
            <a
              href="https://github.com/dharmendrachauhan/ca-policy-json-export"
              className="text-brand-400 hover:underline"
            >
              github.com/dharmendrachauhan/ca-policy-json-export
            </a>
            .
          </p>
        </Section>

        <Section title="6. Changes to this policy">
          <p className="leading-7">
            If the Extension&apos;s data practices change, this page will be updated before the new version is
            published.
          </p>
        </Section>

        <Section title="7. Contact">
          <p className="leading-7">Questions about this policy: {mail}.</p>
        </Section>
      </div>
    </LegalShell>
  );
}
