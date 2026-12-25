import assert from "node:assert/strict";
import { test } from "node:test";
import { kenyanPhone, quoteMessage, readableDate, whatsappLink } from "./contact.ts";

test("accepts the usual ways to type a Kenyan number", () => {
  for (const typed of ["0702 228 528", "702228528", "+254 702 228 528", "254702228528", "0702-228-528"]) {
    assert.equal(kenyanPhone(typed), "702228528");
  }
  assert.equal(kenyanPhone("0112345678"), "112345678");
});

test("refuses numbers with missing or extra digits", () => {
  for (const typed of ["7022", "", "07022285281", "0202228528", "hello"]) {
    assert.equal(kenyanPhone(typed), null);
  }
});

test("writes the date in words", () => {
  assert.equal(readableDate("2027-02-20"), "Saturday 20 February 2027");
});

test("the message lists only what was filled in", () => {
  const message = quoteMessage({
    firstName: "Test",
    lastName: "Person",
    phone: "0700000000",
    event: "Wedding",
    date: "2027-02-20",
    notes: "  ",
  });
  assert.equal(
    message,
    "Hello Kitau, I would like a quote.\n\nName: Test Person\nPhone: +254 700000000\nEvent: Wedding\nDate: Saturday 20 February 2027",
  );
});

test("special characters survive the trip to WhatsApp", () => {
  const url = new URL(whatsappLink("Tea & cake?\nYes #1"));
  assert.equal(url.searchParams.get("text"), "Tea & cake?\nYes #1");
});
