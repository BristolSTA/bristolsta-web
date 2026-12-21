"use client";
import EmailLink from "@/components/email-link";
import StaText from "@/components/sta-text";

export default function ContactInfo() {
  return (
    <StaText>
      We&apos;re always happy to answer any questions you have or provide more
      information about our services! The easiest way to contact us is to use
      the form below, or you can{" "}
      <EmailLink user="committee">email the committee</EmailLink>.
    </StaText>
  );
}
