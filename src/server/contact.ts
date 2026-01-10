import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

// HTML escape function to prevent XSS
function escapeHtml(text: string): string {
    const htmlEscapes: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    };
    return text.replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}

type ContactFormInput = { name: string; email: string; message: string };

export const submitContactForm = createServerFn({ method: "POST" })
    .inputValidator((d: ContactFormInput) => contactSchema.parse(d))
    .handler(async ({ data }) => {
        console.log("[Contact] Form submission received");
        const { name, email, message } = data;
        const apiKey = process.env.RESEND_API_KEY;
        console.log("[Contact] API key present:", !!apiKey);

        if (!apiKey) {
            console.error("[Contact] RESEND_API_KEY is not set");
            throw new Error("Server configuration error. Please try again later.");
        }

        // Escape user input to prevent XSS in email
        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

        try {
            const response = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${apiKey}`,
                },
                body: JSON.stringify({
                    from: "Portfolio <onboarding@resend.dev>",
                    to: "fwzfhmy@gmail.com",
                    replyTo: safeEmail,
                    subject: `New Contact from ${safeName}`,
                    html: `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          `,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("[Contact] Resend API error:", errorData);
                throw new Error(errorData.message || "Failed to send email");
            }

            return { success: true };
        } catch (error) {
            console.error("[Contact] Error sending email:", error);
            if (error instanceof Error && error.message !== "Could not send your message. Please try again later.") {
                throw new Error(error.message);
            }
            throw new Error("Could not send your message. Please try again later.");
        }
    });
