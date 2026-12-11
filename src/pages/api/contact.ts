import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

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
		});

		if (error) {
			return new Response(
				JSON.stringify({ error: "The message could not be sent." }),
				{ status: 502, headers: { "Content-Type": "application/json" } },
			);
		}

		return new Response(
			JSON.stringify({ success: true }),
			{ status: 200, headers: { "Content-Type": "application/json" } },
		);
	} catch {
		return new Response(
			JSON.stringify({ error: "The message could not be sent." }),
			{ status: 500, headers: { "Content-Type": "application/json" } },
		);
	}
};
