export const contactEmail = "agundaaustine@yahoo.com";
export const contactPhone = "+254707835758";

const introductionMessage = `Hi Austine,

I came across your portfolio and would love to connect about [your topic]. Would you be available for a conversation?

Looking forward to hearing from you.

Best,
[Your name]`;

export const emailContactHref = `mailto:${contactEmail}?subject=${encodeURIComponent("Let's connect")}&body=${encodeURIComponent(introductionMessage)}`;
export const textContactHref = `sms:${contactPhone}?body=${encodeURIComponent(introductionMessage)}`;
