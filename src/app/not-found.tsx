import { ButtonLink } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/Heading";

export default function NotFound() {
  return (
    <>
      <PageHeading
        title="This page is *not here*"
        lead="The address may have a typing mistake, or the page has moved."
      />
      <div className="wrap flex flex-wrap gap-3.5 pb-28">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/portfolio" look="outline">
          See the portfolio
        </ButtonLink>
      </div>
    </>
  );
}
