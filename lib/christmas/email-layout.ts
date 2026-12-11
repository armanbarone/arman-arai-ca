import "server-only";
import { esc } from "@/lib/portal/email";
import { BUSINESS, BUSINESS_ADDRESS_ONE_LINE } from "@/lib/portal/business";

interface ChristmasEmailLayout {
  preheader: string;
  eyebrow: string;
  heading: string;
  bodyHtml: string;
  button: { label: string; href: string };
  reference: string;
  photograph?: boolean;
}

/** Table-based and inline-styled so the Christmas design also works in email.
 * The message, payment details and next step never depend on images loading. */
export function christmasEmailLayout(opts: ChristmasEmailLayout) {
  const photograph = opts.photograph ? `<tr><td style="padding:0;background:#153d30"><img src="https://cdn.armanarai.ca/cdn-cgi/image/format=jpeg,width=1200,quality=85/christmas/2026/real-sessions-dec10/christmas-wonder-1600.webp" width="600" alt="A little Christmas wonder: a baby meeting Santa beside the tree." style="display:block;width:100%;max-width:600px;height:auto;border:0"></td></tr>` : "";
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(opts.heading)}</title>
<style>@media only screen and (max-width:620px){.xm-email-pad{padding-left:22px!important;padding-right:22px!important}.xm-email-title{font-size:30px!important}.xm-email-shell{width:100%!important}}body{margin:0!important}a{color:#8a2932}</style></head>
<body style="margin:0;padding:0;background:#eae5db;color:#263c31;-webkit-text-size-adjust:100%">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background:#eae5db"><tr><td align="center" style="padding:24px 10px">
<!--[if mso]><table role="presentation" width="600" align="center" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
<table role="presentation" class="xm-email-shell" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background:#fffaf0;border:1px solid #d8ceb9">
<tr><td align="center" style="padding:13px 12px;background:#153d30;color:#edcc86;font-family:Arial,sans-serif;font-size:13px;line-height:20px;letter-spacing:14px" aria-hidden="true">✦ <span style="color:#e6a49b">●</span> ✦ <span style="color:#f5e5b4">●</span> ✦ <span style="color:#e6a49b">●</span> ✦</td></tr>
<tr><td class="xm-email-pad" align="center" style="padding:20px 36px 34px;background:#153d30;border-bottom:4px solid #d3ae64">
<p style="margin:0 0 23px;color:#f5e7c6;font-family:Georgia,'Times New Roman',serif;font-size:22px;letter-spacing:1px">Arman Arai</p>
<p style="margin:0 0 13px;color:#dfc78f;font-family:Arial,sans-serif;font-size:10px;font-weight:bold;line-height:18px;letter-spacing:2px;text-transform:uppercase">${esc(opts.eyebrow)}</p>
<h1 class="xm-email-title" style="margin:0;color:#fff2d4;font-family:Georgia,'Times New Roman',serif;font-size:36px;font-weight:normal;line-height:1.2">${esc(opts.heading)}</h1>
<p style="margin:20px 0 0;color:#dfc78f;font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px">CHRISTMAS WITH SANTA · NORTH VANCOUVER</p>
</td></tr>
${photograph}
<tr><td class="xm-email-pad" style="padding:30px 36px 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:#263c31">${opts.bodyHtml}</td></tr>
<tr><td align="center" class="xm-email-pad" style="padding:8px 36px 32px"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" bgcolor="#982d38" style="background:#982d38;border:1px solid #7d1e29;border-radius:3px;mso-padding-alt:15px 23px"><a href="${esc(opts.button.href)}" style="display:inline-block;padding:15px 23px;color:#fff7e7;font-family:Arial,sans-serif;font-size:14px;font-weight:bold;line-height:20px;text-decoration:none">${esc(opts.button.label)}</a></td></tr></table></td></tr>
<tr><td align="center" class="xm-email-pad" style="padding:22px 36px;background:#f3ead7;border-top:1px solid #ded1b5">
<p style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:20px;color:#254b3a">A little Christmas. A memory to keep.</p>
<p style="margin:0;font-family:Arial,sans-serif;font-size:12px;line-height:1.8;color:#5a6658">Questions? Just reply — I’m happy to help.<br><a href="mailto:${esc(BUSINESS.email)}" style="color:#254b3a">${esc(BUSINESS.email)}</a> · ${esc(BUSINESS.phone)}</p>
</td></tr>
<tr><td class="xm-email-pad" align="center" style="padding:20px 36px;font-family:Arial,sans-serif;font-size:10px;line-height:1.8;color:#6b6c60">
<p style="margin:0 0 6px">Your Christmas booking · ${esc(opts.reference)}</p>
<p style="margin:0">${esc(BUSINESS.legalName)}, operating as ${esc(BUSINESS.tradeName)}<br>Business address: ${esc(BUSINESS_ADDRESS_ONE_LINE)}<br>Sent to help you plan and manage your Christmas session.</p>
</td></tr></table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>`;
}

export const christmasParagraph = (text: string) => `<p style="margin:0 0 18px">${esc(text)}</p>`;
export function christmasNote(title: string, bodyHtml: string) {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:22px 0;background:#f3ead7;border-left:3px solid #b8944f"><tr><td style="padding:20px 22px"><h2 style="margin:0 0 10px;color:#254b3a;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;font-weight:normal">${esc(title)}</h2><div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.8;color:#334b3b">${bodyHtml}</div></td></tr></table>`;
}

export function christmasSection(title: string, paragraphs: string[]) {
  return `<h2 style="margin:27px 0 10px;color:#254b3a;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;font-weight:normal">${esc(title)}</h2>${paragraphs.map(christmasParagraph).join("")}`;
}
