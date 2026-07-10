// src/core/complianceEngine.js
// Chain-of-custody builder + compliance PDF generator

function generateComplianceSummary(donation, donorName = "") {
  if (!donation.events || donation.events.length === 0) {
    return "No compliance events recorded for this donation.";
  }

  const lines = [
    "                                               ",
    "      FOOD REDISTRIBUTION AI SYSTEM — COMPLIANCE RECORD      ",
    "                                               ",
    `Donation ID  : ${donation.id}`,
    `Donor        : ${donorName || donation.donorId}`,
    `Items        : ${donation.items}`,
    `Weight       : ${donation.weightKg ?? "N/A"} kg`,
    `Final Status : ${donation.status}`,
    `Expires At   : ${donation.expiresAt ?? "N/A"}`,
    "                                               ",
    "CHAIN OF CUSTODY",
    "                                                                       ",
    ...donation.events.map((ev, i) => {
      let line = `${i + 1}. [${ev.timestamp.slice(0, 19).replace("T", " ")}]`;
      line += ` ${ev.type} | Actor: ${ev.actor}`;
      if (ev.from) line += ` | ${ev.from} -> ${ev.to}`;
      if (ev.reason) line += ` | Note: ${ev.reason}`;
      if (ev.photo) line += " |  Photo attached";
      return line;
    }),
    "                                                                         ",
    `Generated: ${new Date().toISOString().slice(0, 19).replace("T", " ")} UTC`,
  ];

  return lines.join("\n");
}

function downloadCompliance(donation, donorName = "") {
  const summary = generateComplianceSummary(donation, donorName);

  const photoSections = (donation.events || [])
    .filter((ev) => ev.photo)
    .map(
      (ev, i) => `
      <div style="margin: 20px 0;">
        <p style="font-weight:bold; margin-bottom:6px;">
          Photo ${i + 1} — ${ev.type} at ${ev.timestamp.slice(0, 19).replace("T", " ")}
        </p>
        <img src="${ev.photo}"
             style="max-width:400px; border:1px solid #ccc; border-radius:4px;" />
      </div>
    `,
    )
    .join("");

  const win = window.open("", "_blank");
  win.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Compliance — ${donation.id}</title>
        <style>
          body {
            font-family: monospace;
            font-size: 13px;
            padding: 40px;
            color: #1a1a2e;
            line-height: 1.6;
          }
          pre { white-space: pre-wrap; }
          .photos { margin-top: 30px; }
          @media print {
            body { padding: 10px; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <button onclick="window.print()"
          style="margin-bottom:20px; padding:8px 16px;
                 background:#10b981; color:white; border:none;
                 border-radius:4px; cursor:pointer; font-size:13px;">
          Print / Save as PDF
        </button>
        <pre>${summary}</pre>
        ${photoSections ? `<div class="photos">${photoSections}</div>` : ""}
      </body>
    </html>
  `);
  win.document.close();
}

export { generateComplianceSummary, downloadCompliance };
