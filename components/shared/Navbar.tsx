import Link from "next/link";
import { Button } from "../ui/button";
import Image from "next/image";
import { DialogButton } from "./DialogButton";

export default function Navbar() {
  return (
    <nav className="bg-neutral-primary  w-full z-20 top-0 start-0 border-b border-default py-6">
      <div className="max-w-screen-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link
          href="https://flowbite.com/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <Image
            src="/assets/logo.jpg"
            width={50}
            height={50}
            alt="Lyreco Logo"
          />
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
            Logistik-Optimierungssoftware
          </span>
        </Link>
        <div className="flex gap-6">
          <Button variant="outline">Routen optimieren</Button>
          <DialogButton variant="outline" buttonTitle="Algorithmus-info">
            children
          </DialogButton>
          <Button variant="ghost">Abmelden</Button>
        </div>
      </div>
    </nav>
  );
}
