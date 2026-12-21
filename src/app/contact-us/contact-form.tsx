"use client";
import { Turnstile } from "nextjs-turnstile";
import StaText from "@/components/sta-text";
import { sendContactMessage } from "./verify-turnstile";
import { Button } from "react-aria-components";
import { redirect } from "next/navigation";
import { SubmitEvent } from "react";

export default function ContactForm() {
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await sendContactMessage({
      token: formData.get("cf-turnstile-response")?.toString() ?? "",
      name: formData.get("name")?.toString() ?? "",
      email: formData.get("email")?.toString() ?? "",
      message: formData.get("message")?.toString() ?? "",
    });

    if (result.ok) {
      alert("Message sent! Thank you for getting in touch ❤️");
      redirect("/");
    } else if (result.error === "captcha") {
      alert("Please complete the CAPTCHA or try again to send your message.");
    } else if (result.error === "invalid") {
      alert(
        "Please check your name, email and message (up to 1500 characters) and try again.",
      );
    } else {
      alert(
        "Sorry, something went wrong sending your message. Please try again later.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-row">
        <StaText className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" maxLength={100} required />
        </StaText>
        <StaText className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            maxLength={254}
            required
          />
        </StaText>
      </div>
      <StaText className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1500}
          required
        ></textarea>
      </StaText>
      <div className="mx-3">
        <Turnstile
          theme="dark"
          size="normal"
          responseFieldName="cf-turnstile-response"
          onError={() => {
            console.log("Turnstile error");
          }}
          onExpire={() => {
            console.log("Turnstile expired");
          }}
          onSuccess={() => {
            console.log("Turnstile success");
          }}
        />
      </div>
      <Button type="submit" className="sta-btn">
        Send message
      </Button>
    </form>
  );
}
