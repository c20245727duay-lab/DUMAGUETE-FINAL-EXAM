import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

const escapeHtml = (value: string) =>
	value.replace(/[&<>"']/g, (character) => {
		const entities: Record<string, string> = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			'"': "&quot;",
			"'": "&#039;",
		};
		return entities[character];
	});

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();
		const name = String(body.name ?? "").trim();
		const email = String(body.email ?? "").trim();
		const message = String(body.message ?? "").trim();

		if (!name || !email || !message) {
			return new Response(
				JSON.stringify({ error: "Name, email, and message are required." }),
				{ status: 400, headers: { "Content-Type": "application/json" } },
			);
		}

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return new Response(
				JSON.stringify({ error: "Please enter a valid email address." }),
				{ status: 400, headers: { "Content-Type": "application/json" } },
			);
		}

		const apiKey = import.meta.env.RESEND_API_KEY;
		const toEmail = import.meta.env.CONTACT_TO_EMAIL;
		const fromEmail = import.meta.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

		if (!apiKey || !toEmail) {
			return new Response(
				JSON.stringify({ error: "Contact delivery is not configured." }),
				{ status: 500, headers: { "Content-Type": "application/json" } },
			);
		}

		const resend = new Resend(apiKey);
		const { error } = await resend.emails.send({
			from: fromEmail,
			to: [toEmail],
			replyTo: email,
			subject: `Dumaguete Heritage Guide message from ${name}`,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
			html: `
				<!doctype html>
				<html lang="en">
					<head>
						<meta charset="utf-8" />
						<meta name="viewport" content="width=device-width, initial-scale=1" />
						<title>New Dumaguete Heritage Guide message</title>
					</head>
					<body style="margin:0;padding:32px 16px;background:#f3ead7;font-family:Arial,sans-serif;color:#1b1a18;">
						<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
							<tr>
								<td align="center">
									<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;">
										<tr>
											<td style="padding:28px 32px;background:#681b32;border-radius:16px 16px 0 0;">
												<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
													<tr>
														<td width="52" valign="middle">
															<div style="width:44px;height:44px;border-radius:12px;background:#c09a50;text-align:center;line-height:44px;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:bold;color:#681b32;">D</div>
														</td>
														<td valign="middle">
															<div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:bold;color:#fffaf0;">Dumaguete City</div>
															<div style="margin-top:4px;font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:#d1b16c;">Heritage Guide</div>
														</td>
													</tr>
												</table>
											</td>
										</tr>
										<tr>
											<td style="padding:36px 32px 32px;background:#fffaf0;border:1px solid #e5dac1;border-top:0;">
												<p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#c09a50;">New inquiry</p>
												<h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:1.15;color:#681b32;">A message from ${escapeHtml(name)}</h1>

												<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;">
													<tr>
														<td style="width:80px;padding:0 12px 16px 0;font-size:13px;font-weight:bold;color:#625b51;vertical-align:top;">Name</td>
														<td style="padding:0 0 16px;font-size:15px;color:#1b1a18;">${escapeHtml(name)}</td>
													</tr>
													<tr>
														<td style="width:80px;padding:0 12px 16px 0;font-size:13px;font-weight:bold;color:#625b51;vertical-align:top;">Email</td>
														<td style="padding:0 0 16px;font-size:15px;">
															<a href="mailto:${escapeHtml(email)}" style="color:#681b32;text-decoration:underline;">${escapeHtml(email)}</a>
														</td>
													</tr>
												</table>

												<div style="margin-top:8px;padding:20px;background:#f3ead7;border-left:4px solid #c09a50;border-radius:6px;">
													<p style="margin:0 0 10px;font-size:12px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:#625b51;">Message</p>
													<div style="font-size:16px;line-height:1.7;white-space:pre-wrap;color:#1b1a18;">${escapeHtml(message)}</div>
												</div>

												<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;">
													<tr>
														<td style="border-radius:6px;background:#681b32;">
															<a href="mailto:${escapeHtml(email)}" style="display:inline-block;padding:13px 20px;font-size:14px;font-weight:bold;text-decoration:none;color:#fffaf0;">Reply to ${escapeHtml(name)}</a>
														</td>
													</tr>
												</table>
											</td>
										</tr>
										<tr>
											<td style="padding:20px 32px;text-align:center;background:#1b1a18;border-radius:0 0 16px 16px;">
												<p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;font-weight:bold;color:#f3ead7;">Dumaguete City Heritage Guide</p>
												<p style="margin:6px 0 0;font-size:12px;color:#c6bba8;">City of Gentle People · Negros Oriental</p>
											</td>
										</tr>
									</table>
								</td>
							</tr>
						</table>
					</body>
				</html>
			`,
		});

		if (error) {
			console.error("Resend contact delivery failed:", error);
			return new Response(
				JSON.stringify({
					error: error.message || "The email service rejected the message.",
				}),
				{ status: 502, headers: { "Content-Type": "application/json" } },
			);
		}

		return new Response(
			JSON.stringify({ success: true }),
			{ status: 200, headers: { "Content-Type": "application/json" } },
		);
	} catch (error) {
		console.error("Contact request failed:", error);
		return new Response(
			JSON.stringify({
				error: error instanceof Error ? error.message : "The message could not be sent.",
			}),
			{ status: 500, headers: { "Content-Type": "application/json" } },
		);
	}
};
